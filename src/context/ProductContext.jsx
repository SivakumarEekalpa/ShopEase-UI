import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const ProductContext = createContext();

// Custom Hook
export const useProducts = () => {
  return useContext(ProductContext);
};

export const ProductProvider = ({ children }) => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Filter State
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  // Sort State
  const [sortOption, setSortOption] =
    useState("");

  // Fetch Products
  useEffect(() => {

    const fetchProducts = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch products"
          );
        }

        const data = await response.json();

        setProducts(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  // Unique Categories
  const categories = useMemo(() => {

    return [
      "all",
      ...new Set(
        products.map(
          (product) => product.category
        )
      )
    ];

  }, [products]);

  // Filter + Search + Sort
  const filteredProducts = useMemo(() => {

    let updatedProducts = [...products];

    // Search
    if (searchTerm) {

      updatedProducts =
        updatedProducts.filter((product) =>
          product.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        );
    }

    // Category Filter
    if (selectedCategory !== "all") {

      updatedProducts =
        updatedProducts.filter(
          (product) =>
            product.category === selectedCategory
        );
    }

    // Sorting
    switch (sortOption) {

      case "price-low":
        updatedProducts.sort(
          (a, b) => a.price - b.price
        );
        break;

      case "price-high":
        updatedProducts.sort(
          (a, b) => b.price - a.price
        );
        break;

      case "rating":
        updatedProducts.sort(
          (a, b) =>
            b.rating.rate - a.rating.rate
        );
        break;

      case "az":
        updatedProducts.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      default:
        break;
    }

    return updatedProducts;

  }, [
    products,
    searchTerm,
    selectedCategory,
    sortOption
  ]);

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        loading,
        error,

        searchTerm,
        setSearchTerm,

        selectedCategory,
        setSelectedCategory,

        sortOption,
        setSortOption,

        categories
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};