
const SearchButton = ({ label = "Search", className = "", ...rest }) => {
  return (
    <button id="search-button" type="submit" className={className} {...rest}>
      {label}
    </button>
  );
};

export default SearchButton;
