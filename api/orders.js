import {
  createOrder,
  createOrderProduct,
  getOrderById,
  getOrdersByUserId,
  getProductsByOrderId,
} from "#db/queries/orders";
import { getProductById } from "#db/queries/producs";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";
import express from "express";
const ordersRouter = express.Router();
export default ordersRouter;

ordersRouter.post(
  "/",
  requireBody(["date"]),
  requireUser,
  async (req, res, next) => {
    const { date } = req.body;
    const newOrder = await createOrder(date, req.user.id);
    res.status(201).send(newOrder);
  },
);

ordersRouter.get("/", requireUser, async (req, res, next) => {
  const orders = await getOrdersByUserId(req.user.id);
  res.send(orders);
});

ordersRouter.get("/:id", requireUser, async (req, res, next) => {
  const { id } = req.params;
  const order = await getOrderById(id);
  if (!order) {
    res.status(404).send();
  }
  if (req.user.id !== order.user_id) {
    res.status(403).send();
  }
  res.send(order);
});

ordersRouter.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  requireUser,
  async (req, res, next) => {
    const { id } = req.params;
    const { productId, quantity } = req.body;
    const order = await getOrderById(id);
    if (!order) {
      res.status(404).send();
    }
    if (order.user_id !== req.user.id) {
      res.status(403).send();
    }
    const product = getProductById(productId);
    if (!product) {
      res.status(400).send();
    }
    const orderProduct = await createOrderProduct(id, productId, quantity);

    res.status(201).send(orderProduct);
  },
);

ordersRouter.get("/:id/products", requireUser, async (req, res, next) => {
  const { id } = req.params;

  const order = await getOrderById(id);

  if (!order) {
    return res.status(404).send();
  }
  if (req.user.id !== order.user_id) {
    return res.status(403).send();
  }
  const products = await getProductsByOrderId(id);

  res.send(products);
});
