import {
  getOrdersByProductId,
  getProducts,
  getProductById,
} from "#db/queries/producs";
import requireUser from "#middleware/requireUser";
import express from "express";

const productsRouter = express.Router();
export default productsRouter;

productsRouter.get("/", async (req, res, next) => {
  res.send(await getProducts());
});

productsRouter.get("/:id", async (req, res, next) => {
  const { id } = req.params;
  const product = await getProductById(id);
  if (!product) {
    return res.status(404).send();
  }
  res.status(200).send(product);
});
productsRouter.get("/:id/orders", requireUser, async (req, res, next) => {
  const { id } = req.params;
  const product = await getProductById(id);
  if (!product) {
    return res.status(404).send();
  }
  const orders = await getOrdersByProductId(id);
  res.status(200).send(orders);
});
