import db from "#db/client";
export async function createOrder(date, user_id) {
  const SQL = `
    INSERT INTO orders (date, user_id)
    VALUES ($1, $2)
    RETURNING *
    `;
  const response = await db.query(SQL, [date, user_id]);
  return response.rows[0];
}
export async function getOrdersByUserId(id) {
  const SQL = `
  SELECT *
  FROM orders
  WHERE user_id = $1
  `;
  const response = await db.query(SQL, [id]);
  return response.rows;
}
export async function getOrderById(id) {
  const SQL = `
  SELECT *
  FROM orders
  WHERE id = $1
  `;
  const response = await db.query(SQL, [id]);
  return response.rows[0];
}
export async function createOrderProduct(orderId, productId, quantity) {
  const SQL = `
INSERT INTO orders_products (order_id, product_id, quantity)
VALUES ($1, $2, $3)
RETURNING *
`;
  const response = await db.query(SQL, [orderId, productId, quantity]);
  return response.rows[0];
}
export async function getProductsByOrderId(orderId) {
  const SQL = `
  SELECT products.*
  FROM products
  INNER JOIN orders_products 
  ON products.id = orders_products.product_id
  WHERE orders_products.order_id = $1
  `;
  const response = await db.query(SQL, [orderId]);
  return response.rows;
}
