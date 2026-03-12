import React from "react";

function SearchBar({
  city,
  setCity,
  handleSearch,
  suggestions = [],
  getCitySuggestions
}) {

  return (

    <div className="search-container">

      <input
        type="text"
        value={city}
        placeholder="Enter city"
        onChange={(e) => {
          setCity(e.target.value);
          getCitySuggestions(e.target.value);
        }}
        className="search-input"
      />

      <button onClick={handleSearch} className="search-button">
        Search
      </button>

      {/* Suggestions dropdown */}

      {suggestions.length > 0 && (

        <div className="suggestions-box">

          {suggestions.map((item, index) => (

            <div
              key={index}
              onClick={() => setCity(item.name)}
              className="suggestion-item"
            >
              {item.name}, {item.country}
            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default SearchBar;