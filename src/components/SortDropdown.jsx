import { useProducts } from "../context/ProductContext";

const SortDropdown = () => {
  const { sortOption, setSortOption } =
    useProducts();

  return (
    <select
      className="sort-select"
      value={sortOption}
      onChange={(e) =>
        setSortOption(e.target.value)
      }
    >
      <option value="">
        Sort By
      </option>

      <option value="price-low">
        Price Low → High
      </option>

      <option value="price-high">
        Price High → Low
      </option>

      <option value="rating">
        Rating
      </option>

      <option value="az">
        A-Z
      </option>
    </select>
  );
};

export default SortDropdown;