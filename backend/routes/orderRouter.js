import express from "express";
import {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
  cancelOrder,
  deleteOrder
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/place", authMiddleware, placeOrder);
router.get("/verify", verifyOrder);          // ✅ NO auth
router.post("/userorders", authMiddleware, userOrders);
router.get("/list", listOrders);
router.post("/status", updateStatus);

// ✅ ADDED (ONLY THIS)
router.post("/cancel", authMiddleware, cancelOrder);
router.delete("/delete/:id", deleteOrder);

export default router;
