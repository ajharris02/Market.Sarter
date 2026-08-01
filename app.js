import ordersRouter from "#api/orders";
import productsRouter from "#api/products";
import usersRouter from "#api/users";
import express from "express";
import getUserFromToken from "#middleware/getUserFromToken";
const app = express();
export default app;

app.use(express.json());

app.use(getUserFromToken);

app.use("/users", usersRouter);
app.use("/products", productsRouter);
app.use("/orders", ordersRouter);

app.use((err, req, res, next) => {
  if (err.code === "23503" || err.code === "23505") {
    return res.status(400).send(err.detail);
  }

  next(err);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong :(");
});
