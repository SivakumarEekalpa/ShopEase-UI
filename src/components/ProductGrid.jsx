import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

const ProductGrid = ({ products }) => {

  if (!products.length) {
    return <EmptyState />;
  }

  return (
    <div className="products-grid">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

    </div>
  );
};

export default ProductGrid;