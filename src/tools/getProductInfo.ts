import { findProductByName } from "../db/productsRepository.js";

export async function getProductInfo(productName: string) {
  const product = await findProductByName(productName);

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