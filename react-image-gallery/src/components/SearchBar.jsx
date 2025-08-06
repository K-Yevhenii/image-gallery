function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      name="searchQuery"
      value={value}
      autocomplete="off"
      placeholder="Search images..."
      onChange={onChange}
    />
  );
}
export default SearchBar;
