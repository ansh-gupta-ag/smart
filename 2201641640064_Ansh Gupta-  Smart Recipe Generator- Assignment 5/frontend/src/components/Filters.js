import React from 'react';

// The props remain the same
function Filters({ setDifficultyFilter, setTimeFilter, setDietaryFilter }) {
  return (
    <div className="filters">
      <h3>Filter Results</h3>
      <div className="filter-group">
        <label>Difficulty:</label>
        <select onChange={(e) => setDifficultyFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Cooking Time:</label>
        <select onChange={(e) => setTimeFilter(Number(e.target.value))}>
          <option value={0}>Any</option>
          <option value={30}>Under 30 mins</option>
          <option value={60}>Under 60 mins</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label>Dietary:</label>
        <select onChange={(e) => setDietaryFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="vegetarian">Vegetarian</option>
          {/* <option value="non-vegetarian">Non-Vegetarian</option> ADDED: Non-Vegetarian option */}
          <option value="vegan">Vegan</option>
          <option value="gluten-free">Gluten-Free</option>
        </select>
      </div>
    </div>
  );
}

export default Filters;