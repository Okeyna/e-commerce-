import React, { useId } from 'react'
import './SearchBar.css'

const SearchBar = ({ searchTerm, onSearch }) => {
  const searchId = useId() // Using useId for unique accessibility ID

  const handleChange = (e) => {
    onSearch(e.target.value)
  }

  const handleClear = () => {
    onSearch('')
  }

  return (
    <div className="search-bar-container">
      <label htmlFor={searchId} className="search-label">
        🔍 Search Products
      </label>
      <div className="search-input-wrapper">
        <input
          id={searchId}
          type="text"
          className="search-input"
          placeholder="Search by name, brand, category, or description..."
          value={searchTerm}
          onChange={handleChange}
        />
        {searchTerm && (
          <button className="clear-btn" onClick={handleClear} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
      {searchTerm && (
        <div className="search-info">
          Showing results for: <strong>"{searchTerm}"</strong>
        </div>
      )}
    </div>
  )
}

export default SearchBar