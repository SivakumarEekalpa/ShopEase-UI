const BASE_URL = "https://fakestoreapi.com";

// Get All Products
export const getProducts = async () => {

  const response = await fetch(
    `${BASE_URL}/products`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

// Get Single Product
export const getProductById = async (id) => {

  const response = await fetch(
    `${BASE_URL}/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
};

// Get Categories
export const getCategories = async () => {

  const response = await fetch(
    `${BASE_URL}/products/categories`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};
