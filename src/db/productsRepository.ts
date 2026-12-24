import { pool } from "./pool.js";

export async function getAllProducts() {
  const result = await pool.query(
    `SELECT id, name, description, interest_rate, currency
     FROM bank_products
     ORDER BY id`
  );

  return result.rows;
}

export async function findProductByName(productName: string) {
    const normalizedName = productName.trim();
  
    if (!normalizedName) {
      return null;
    }
  
    const result = await pool.query(
      `SELECT id, name, description, interest_rate, currency
       FROM bank_products
       WHERE name ILIKE $1
       ORDER BY id
       LIMIT 1`,
      [`%${normalizedName}%`]
    );
  
    return result.rows[0] ?? null;
  }