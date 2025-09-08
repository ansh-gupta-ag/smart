import React, { useState } from 'react';
import './App.css';

import IngredientInput from './components/IngredientInput';
import Filters from './components/Filters';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import logo from './asset/logo.png';

function App() {
  const [userInput, setUserInput] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // --- 1. ADD NEW STATE FOR DIETARY PREFERENCES ---
  const [dietaryFilter, setDietaryFilter] = useState('All');

  const handleSearch = async () => {
    if (isLoading) return;
    setHasSearched(true);
    setIsLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/recipes?ingredients=${userInput}`
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setRecipes(data);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
    }
    setIsLoading(false);
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const difficultyMatch =
      difficultyFilter === 'All' || recipe.difficulty === difficultyFilter;
    const timeMatch = timeFilter === 0 || recipe.cookingTime <= timeFilter;
    
    // --- 2. ADD DIETARY LOGIC TO THE FILTER ---
    const dietaryMatch = 
      dietaryFilter === 'All' || (recipe.dietary && recipe.dietary.includes(dietaryFilter));

    return difficultyMatch && timeMatch && dietaryMatch;
  });

  return (
    <>
      <div className="App">
        <header className="App-header">
          <div className="logo-container">
            <img src={logo} alt="Smart Recipe Generator Logo" className="site-logo" />
            <div>
              <h1>Smart Recipe Generator</h1>
              <p>Discover quick, easy, and delicious recipes tailored to your ingredients!</p>
            </div>
          </div>
          <IngredientInput
            userInput={userInput}
            setUserInput={setUserInput}
            handleSearch={handleSearch}
            isLoading={isLoading}
          />
        </header>

        <main className="content-container">
          {recipes.length > 0 && (
            <div className="filters">
              <Filters
                setDifficultyFilter={setDifficultyFilter}
                setTimeFilter={setTimeFilter}
                // --- 3. PASS THE NEW FUNCTION TO THE FILTERS COMPONENT ---
                setDietaryFilter={setDietaryFilter}
              />
            </div>
          )}
          <RecipeList
            recipes={filteredRecipes}
            onSelectRecipe={setSelectedRecipe}
            isLoading={isLoading}
            hasSearched={hasSearched}
          />
        </main>
      </div>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </>
  );
}

export default App;