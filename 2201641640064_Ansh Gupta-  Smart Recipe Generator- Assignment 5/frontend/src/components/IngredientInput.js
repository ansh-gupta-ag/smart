// // src/components/IngredientInput.js

// import React from 'react';
// import { FaSearch } from 'react-icons/fa';

// function IngredientInput({ userInput, setUserInput, handleSearch }) {
//   // This function will be called every time a key is pressed in the input field
//   const handleKeyPress = (event) => {
//     // Check if the key that was pressed was the "Enter" key
//     if (event.key === 'Enter') {
//       handleSearch(); // If it was, call the search function
//     }
//   };

//   return (
//     <div className="search-bar">
//       <input
//         type="text"
//         placeholder="e.g., chicken, rice, tomatoes"
//         value={userInput}
//         onChange={(e) => setUserInput(e.target.value)}
//         onKeyDown={handleKeyPress} // <-- THIS IS THE LINE YOU NEED TO ADD
//       />
//       <button onClick={handleSearch}>
//         <FaSearch style={{ marginRight: '8px' }} />
//         Find Recipes
//       </button>
//     </div>
//   );
// }

// export default IngredientInput;
import React from 'react';
// Import the camera icon
import { FaSearch, FaCamera } from 'react-icons/fa';

// Accept the new 'onImageUpload' prop and 'isLoading'
function IngredientInput({ userInput, setUserInput, handleSearch, isLoading, onImageUpload }) {
  
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onImageUpload(file); // Call the function from App.js
    }
    // Reset the input value to allow uploading the same file again
    event.target.value = null; 
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter ingredients or upload an image..."
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        onKeyDown={handleKeyPress}
        disabled={isLoading}
      />
      <button onClick={handleSearch} disabled={isLoading}>
        <FaSearch style={{ marginRight: '8px' }} />
        {isLoading ? 'Searching...' : 'Find Recipes'}
      </button>

      {/* This is the new upload button. It's a styled label for a hidden file input. */}
      <label htmlFor="image-upload" className="upload-btn">
        <FaCamera />
        <input 
          id="image-upload" 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          style={{ display: 'none' }} // The actual input is hidden
          disabled={isLoading}
        />
      </label>
    </div>
  );
}

export default IngredientInput;