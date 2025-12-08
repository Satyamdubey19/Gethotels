
const FilterBar=({ categories, selectedCategory, onFilterChange }) =>{
  return (
    <div className="filter-bar"> 
      <div className="container">
        <div id="filter-container" className="filter-container">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              data-category={category} 
              onClick={() => onFilterChange(category)} 
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;