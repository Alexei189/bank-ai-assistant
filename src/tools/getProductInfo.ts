import { products } from "./products.js";

export function getProductInfo(productName: string) {
  const normalizedName = productName
    .trim()
    .toLowerCase();

  const product = products.find((item) =>
    item.name.toLowerCase().includes(normalizedName)
  );

  if (!product) {
    return {
      success: false,
      error: "Product not found"
    };
  }

  return {
    success: true,
    data: product
  };
}