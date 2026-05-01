const express = require("express");
const rateLimit = require("express-rate-limit");
const {
  getOrderById,
  listOrders,
  patchOrderStatus,
  placeOrder,
  removeOrder,
  streamOrderStatus,
} = require("../controllers/orders.controller");
const { validateOrderPayload, validateStatusPayload } = require("../middleware/validate");

const router = express.Router();

const orderLimiter = rateLimit({
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  windowMs: 15 * 60 * 1000,
});

router.get("/", listOrders);
router.post("/", orderLimiter, validateOrderPayload, placeOrder);
router.get("/:id", getOrderById);
router.patch("/:id/status", validateStatusPayload, patchOrderStatus);
router.delete("/:id", removeOrder);
router.get("/:id/stream", streamOrderStatus);

module.exports = router;
