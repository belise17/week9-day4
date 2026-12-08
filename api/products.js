
const API_URL = "https://dummyjson.com/products";

export async function fetchProducts({ limit = 12, skip = 0, signal } = {}) {
  const response = await fetch(
    `${API_URL}?limit=${limit}&skip=${skip}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  return response.json();
}
