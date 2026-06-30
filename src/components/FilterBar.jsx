import { useProducts } from "../context/ProductContext";

const FilterBar = () => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
  } = useProducts();

  return (
    <select
      className="filter-select"
      value={selectedCategory}
      onChange={(e) =>
        setSelectedCategory(e.target.value)
      }
    >
      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category.toUpperCase()}
        </option>
      ))}
    </select>
  );
};

export default FilterBar;