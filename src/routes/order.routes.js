import { Router } from "express";
const orderRouter = Router();
import { createOrder , getOrderDetails , updateOrderStatus } from "../controllers/order.controller.js";
import { identifyUser, isStaff } from "../middleware/auth.middleware.js";
import { processPayment } from "../controllers/payment.controller.js";

/**
 * POST - /api/orders/create
 * @desc - Create a new order linked to a table and session
 * @access - Private 
 */
orderRouter.post("/create", identifyUser, isStaff, createOrder);

/**
 * GET - /api/orders/:orderId
 * @desc - Get details of a specific order
 */
orderRouter.get("/:orderId", identifyUser, isStaff, getOrderDetails);

/**
 * PATCH - /api/orders/update-status/:orderId
 * @desc - Update order status (Pending -> Preparing -> Ready)
 */
orderRouter.patch("/status/:orderId", identifyUser, isStaff, updateOrderStatus);

/**
 * POST - /api/orders/pay/:orderId
 * @desc - Process payment (Cash or PayPal) and finalize order
 * @access - Staff/Admin Only
 */
orderRouter.post("/pay/:orderId", identifyUser, isStaff, processPayment);

export default orderRouter;