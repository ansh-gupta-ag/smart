import React from 'react';
import RecipeCard from './RecipeCard';
import { motion } from 'framer-motion';
// Import an icon for the "no results" card
import { FaInbox } from 'react-icons/fa';

// Animation variants for the container to orchestrate staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function RecipeList({ recipes, onSelectRecipe, isLoading, hasSearched }) {
  if (isLoading) {
    return <div className="loader"></div>;
  }

  // 2. UPDATE THE LOGIC TO USE 'hasSearched'
  // Only show the card if a search has been performed AND no recipes were found
  if (hasSearched && recipes.length === 0) {
    // Return a styled card inside a new centering container
    return (
      <div className="no-results-container">
        <motion.div 
          className="no-results-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FaInbox className="no-results-icon" />
          <h4>No Recipes Found</h4>
          <p>Sorry, your ingredients didn't match any of our current recipes. We will be adding more in the future!</p>
        </motion.div>
      </div>
    );
  }


  return (
    <motion.div
      className="recipe-list"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onSelectRecipe={onSelectRecipe}
        />
      ))}
    </motion.div>
  );
}

export default RecipeList;