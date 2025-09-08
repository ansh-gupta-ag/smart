const express = require('express');
const cors = require('cors');
const recipes = require('./recipes.json'); // Import your recipes
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/recipes', (req, res) => {
  // Handle case where ingredients are not provided
  if (!req.query.ingredients) {
    return res.json([]);
  }

  const availableIngredients = req.query.ingredients.split(',').map(item => item.trim());

  const matchedRecipes = recipes
    .map(recipe => {
      // Count how many of the user's ingredients match this recipe
      const matchedCount = recipe.ingredients.filter(ingredient => availableIngredients.includes(ingredient)).length;
      const missingCount = recipe.ingredients.length - matchedCount;

      // Return the recipe along with the match/missing counts
      return { ...recipe, matchedCount, missingCount };
    })
    .filter(recipe => recipe.matchedCount > 0) // Only include recipes with at least one matching ingredient
    .sort((a, b) => {
        // First, sort by the fewest missing ingredients
        if (a.missingCount !== b.missingCount) {
            return a.missingCount - b.missingCount;
        }
        // If missing ingredients are the same, sort by the most matched ingredients
        return b.matchedCount - a.matchedCount;
    });

  res.json(matchedRecipes);
});

const PORT = process.env.PORT || 5000;
const USER_DATA_FILE = './userData.json';

// Helper functions to read/write our simple user database
const readUserData = () => {
  const data = fs.readFileSync(USER_DATA_FILE);
  return JSON.parse(data);
};

const writeUserData = (data) => {
  fs.writeFileSync(USER_DATA_FILE, JSON.stringify(data, null, 2));
};

// --- API Endpoints for User Feedback ---

// GET all favorite recipe IDs and all ratings
app.get('/api/userdata', (req, res) => {
  const userData = readUserData();
  res.json(userData);
});

// POST to add/remove a recipe from favorites
app.post('/api/favorites', (req, res) => {
  const { recipeId } = req.body;
  const userData = readUserData();
  
  if (userData.favorites.includes(recipeId)) {
    // If it's already a favorite, remove it
    userData.favorites = userData.favorites.filter(id => id !== recipeId);
  } else {
    // Otherwise, add it
    userData.favorites.push(recipeId);
  }
  
  writeUserData(userData);
  res.status(200).json(userData.favorites);
});

// POST a rating for a recipe
app.post('/api/ratings', (req, res) => {
  const { recipeId, rating } = req.body;
  const userData = readUserData();
  userData.ratings[recipeId] = rating;
  writeUserData(userData);
  res.status(200).json(userData.ratings);
});

// GET recipe suggestions based on ratings
app.get('/api/suggestions', (req, res) => {
  const userData = readUserData();
  const allRecipes = recipes;

  if (Object.keys(userData.ratings).length < 2) {
    // If not enough ratings, suggest a few popular/easy recipes
    return res.json(allRecipes.filter(r => r.difficulty === 'Easy').slice(0, 4));
  }

  // Simple suggestion logic: Find the most-rated cuisine and suggest others from it
  const ratedRecipeIds = Object.keys(userData.ratings);
  const ratedRecipes = allRecipes.filter(r => ratedRecipeIds.includes(r.id.toString()));
  
  const cuisineCounts = ratedRecipes.reduce((acc, recipe) => {
    acc[recipe.cuisine] = (acc[recipe.cuisine] || 0) + 1;
    return acc;
  }, {});

  const favoriteCuisine = Object.keys(cuisineCounts).sort((a,b) => cuisineCounts[b] - cuisineCounts[a])[0];

  const suggestions = allRecipes.filter(r => 
    r.cuisine === favoriteCuisine && !ratedRecipeIds.includes(r.id.toString())
  ).slice(0, 4);

  res.json(suggestions);
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));