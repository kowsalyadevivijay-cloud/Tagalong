import fallbackProducts from "../data/fallbackProducts";

const BASE_URL = "https://fakestoreapi.com";

let savedProducts = null;

export async function getProducts() {
  if (savedProducts) return savedProducts;

  try {
    const response = await fetch(`${BASE_URL}/products`, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error("Could not load products");
    savedProducts = await response.json();
  } catch {
    savedProducts = fallbackProducts;
  }

  return savedProducts;
}

export async function getProduct(id) {
  const products = await getProducts();
  const product = products.find((item) => item.id === Number(id));

  if (!product) throw new Error("Product not found");
  return product;
}
