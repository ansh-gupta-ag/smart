import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaClock } from 'react-icons/fa';

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

// This component receives the 'onSelectRecipe' function as a prop from RecipeList
function RecipeCard({ recipe, onSelectRecipe }) {
  return (
    // The onClick handler is the key to making the card interactive
    <motion.div 
      className="recipe-card" 
      onClick={() => onSelectRecipe(recipe)}
      variants={cardVariants}
      // The animation will be triggered by the RecipeList component
    >
      <h4>{recipe.name}</h4>
      <div className="recipe-meta">
        <span><FaStar className="icon" /> {recipe.difficulty}</span>
        <span><FaClock className="icon" /> {recipe.cookingTime} mins</span>
      </div>
      <div className="ingredients-info">
        <p><strong>You Have:</strong> {recipe.matchedCount} ingredient(s)</p>
        <p><strong>Missing:</strong> {recipe.missingCount} ingredient(s)</p>
      </div>
    </motion.div>
  );
}

export default RecipeCard;