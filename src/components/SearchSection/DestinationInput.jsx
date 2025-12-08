
const DestinationInput = ({
  value = "",
  onChange = () => {},
  id = "Searchbar",
  name = "destination",
  placeholder = "Mussoorie",
  className = "",
}) => {
  return (
    <input
      type="text"
      id={id}
      name={name}
      placeholder={placeholder}
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
      autoComplete="off"
    />
  );
};

export default DestinationInput;
