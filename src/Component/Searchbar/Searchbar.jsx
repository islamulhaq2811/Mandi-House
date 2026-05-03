import React from 'react';
import './Searchbar.css'; // styling file

const SearchBar = () => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search"
        disabled
      />
      <button disabled>
        ➜
      </button>
    </div>
  );
};

export default SearchBar;
