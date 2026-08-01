import db from "#db/client";
import { createOrder } from "./queries/orders.js";
import { createUser } from "./queries/users.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");
//make 5 more products then seed data table
async function seed() {
  const bob = await createUser("Bob", "iAmBob123");
  const lance = await createUser("Lance", "lanceTheGreat456");

  const SQL = `
  INSERT INTO products (title, description, price) VALUES ('Avatar: The Last Airbender-Themed Keyboard', 'RBG gaming wireless mechanical keyboard, with comfrtable keys and long lasting bettery for long gaming sessions.', 38.99);
  INSERT INTO products (title, description, price) VALUES ('Monitor', 'High resolution gaming monitor with all the latest settings.', 299.99);
  INSERT INTO products (title, description, price) VALUES ('Mouse', 'High perferformance gaming mouse with precise tracking, responsive buttons and comfortable grip.', 24.99);
  INSERT INTO products (title, description, price) VALUES ('Headset', 'Noise canceling wireles headset, exceptional spatial audioand immersive sound quality.', 95.99);
  INSERT INTO products (title, description, price) VALUES ('PC', 'A powerful gaming PC with advanced graphics, high-speed performance, and optimized water cooling for immersive gameplay.', 1699.99);
  INSERT INTO products (title, description, price) VALUES ('Speakers', 'Quality sound LED gaming speakers.', 54.99);
  INSERT INTO products (title, description, price) VALUES ('Mouse Pad', 'Black durable mouse pad witha soft smooth surface.', 27.99);
  INSERT INTO products (title, description, price) VALUES ('Desk', 'LED gaming desk with a PC holder and pleanty of space for your equipment.', 159.99);
  INSERT INTO products (title, description, price) VALUES ('HDMI Cord', 'High resolution lengthy extra HDMI cable.', 21.99);
  INSERT INTO products (title, description, price) VALUES ('Power Srips', 'Used to plug in multiple devices at once.', 23.99);
`;
  await db.query(SQL);
  const bobOrder = await createOrder("2026-07-22", bob.id);
  const lanceOrder = await createOrder("2026-02-15", lance.id);

  const orderProductsSQL = `
  INSERT INTO orders_products (order_id, product_id, quantity) 
  VALUES 
  ($1, 1, 1),
  ($1, 2, 1),
  ($1, 3, 1),
  ($1, 4, 1),
  ($1, 5, 1),
  ($2, 1, 1),
  ($2, 2, 1),
  ($2, 3, 1),
  ($2, 4, 1),
  ($2, 5, 1);
  `;
  await db.query(orderProductsSQL, [bobOrder.id, lanceOrder.id]);

  console.log("db tables seeded");
}
