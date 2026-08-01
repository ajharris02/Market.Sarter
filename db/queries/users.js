import bcrypt from "bcrypt";
import db from "#db/client";

export async function createUser(username, password) {
  const SQL = `
    INSERT INTO users (username, password)
    VALUES ($1, $2)
    RETURNING id, username;
    `;
  const hashedPassword = await bcrypt.hash(password, 10);
  const response = await db.query(SQL, [username, hashedPassword]);
  return response.rows[0];
}

export async function getUserByUsernameAndPassword(username, password) {
  const SQL = `
    SELECT *
    FROM users
    WHERE username = $1
    `;
  const response = await db.query(SQL, [username]);
  const user = response.rows[0];
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;
  return user;
}
export async function getUserById(id) {
  const SQL = `
  SELECT *
  FROM users
  WHERE id = $1
  `;
  const response = await db.query(SQL, [id]);
  return response.rows[0];
}
