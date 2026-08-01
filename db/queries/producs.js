import db from "#db/client";
export async function getProducts() {
  const SQL = `
    SELECT *
    FROM products
    `;
  const response = await db.query(SQL);
  return response.rows;
}
export async function getProductById(id) {
  const SQL = `
    SELECT *
    FROM products
    WHERE id = $1
    `;
  const response = await db.query(SQL, [id]);
  return response.rows[0];
}

export async function getOrdersByProductId(id) {
  const SQL = `
    SELECT orders.*
    FROM orders
    INNER JOIN orders_products
    ON orders.id = orders_products.order_id
    WHERE orders_products.product_id = $1
    `;
  const response = await db.query(SQL, [id]);
  return response.rows;
}
