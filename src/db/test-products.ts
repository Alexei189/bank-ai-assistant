import "dotenv/config";
import { getAllProducts } from "./productsRepository.js";
import { pool } from "./pool.js";

async function testProducts() {
  try {
    const products = await getAllProducts();

    console.log("Products from database:");
    console.log(products);
  } catch (error) {
    console.error("Failed to get products:", error);
  } finally {
    await pool.end();
  }
}

testProducts();
