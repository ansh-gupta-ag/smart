import React from 'react';
// We'll use icons for a more professional look
import { FaTimes, FaStar, FaClock, FaFire } from 'react-icons/fa';

function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null; // Don't render if there's no recipe selected

  return (
    // The backdrop is the semi-transparent background. Clicking it will close the modal.
    <div className="backdrop" onClick={onClose}>
      
      {/* This prevents a click inside the modal from closing it */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>
          <FaTimes />
        </button>
        
        <h2>{recipe.name}</h2>
        
        <div className="recipe-modal-meta">
          <span><FaStar /> {recipe.difficulty}</span>
          <span><FaClock /> {recipe.cookingTime} mins</span>
          <span><FaFire /> {recipe.nutritionalInfo.calories} Calories</span>
        </div>
        
        <h4>Ingredients</h4>
        <ul className="ingredient-list">
          {recipe.ingredients.map((ing) => <li key={ing}>{ing}</li>)}
        </ul>

        <h4>Instructions</h4>
        <p className="instructions-text">{recipe.instructions}</p>
      </div>
    </div>
  );
}

export default RecipeModal;