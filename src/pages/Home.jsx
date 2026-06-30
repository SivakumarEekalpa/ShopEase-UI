import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SortDropdown from "../components/SortDropdown";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";

import { useProducts } from "../context/ProductContext";

const Home = () => {
  const {
    filteredProducts,
    loading,
    error,
  } = useProducts();

  return (
    <>
      <Navbar />

      <div className="home-container">

        <div className="controls">

          <SearchBar />

          <FilterBar />

          <SortDropdown />

        </div>

        {loading && <Loader />}

        {error && (
          <h2 className="error">
            {error}
          </h2>
        )}

        {!loading && !error && (
          <ProductGrid
            products={filteredProducts}
          />
        )}

      </div>
    </>
  );
};

export default Home;