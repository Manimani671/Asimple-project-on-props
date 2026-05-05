import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="search-bar-container mb-4">
      <div className="input-group">
        {/* <span className="input-group-text">
          <i className="bi bi-search"></i>
        </span> */}
        <input 
          type="text"
          className="form-control m-3"
          placeholder="Search products by name, category, or company..."
          value={searchTerm}
          onChange={handleSearch}
          style={{
            fontSize: '16px',
            padding: '12px 16px',
            borderRadius: '0 4px 4px 0'
          }}
        />
        {searchTerm && (
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={clearSearch}
            title="Clear search"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>
      {searchTerm && (
        <small className="text-muted mt-1 d-block">
          Searching for: "{searchTerm}"
        </small>
      )}
    </div>
  );
};

export default SearchBar;
