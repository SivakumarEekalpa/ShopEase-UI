import { useProducts } from "../context/ProductContext";

const SearchBar = () => {
  const { searchTerm, setSearchTerm } =
    useProducts();

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />
  );
};

export default SearchBar;