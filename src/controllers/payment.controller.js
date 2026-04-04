import orderModel from "../models/order.model.js";
import sessionModel from "../models/session.model.js";
import tableModel from "../models/table.model.js";
import paymentModel from "../models/payment.model.js";
import { getPayPalAccessToken } from "../utils/paypal.js";
import axios from 'axios';

export async function processPayment(req, res) {
    try {
        const { orderId } = req.params;
        const { paymentMethod, amount, paypalOrderId } = req.body;
        const userId = req.user.id;

        // 1. Find the Order
        const order = await orderModel.findById(orderId);
        if (!order || order.status === "Paid") {
            return res.status(400).json({ message: "Order not found or already paid." });
        }

        let transactionId = null;

        // 2. If PayPal: Verify and Capture the funds
        if (paymentMethod === "PayPal") {
            const accessToken = await getPayPalAccessToken();
            const captureResponse = await axios({
                url: `${process.env.PAYPAL_API_URL}/v2/checkout/orders/${paypalOrderId}/capture`,
                method: 'post',
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
            });

            if (captureResponse.data.status !== "COMPLETED") {
                return res.status(400).json({ message: "PayPal payment failed capture." });
            }
            transactionId = captureResponse.data.id;
        }

        // 3. Create the Payment Record (The Audit Trail)
        const payment = await paymentModel.create({
            order: orderId,
            session: order.session,
            staff: userId,
            amount: amount || order.totalAmount,
            paymentMethod,
            transactionId,
            status: "Completed"
        });

        // 4. THE CHAIN REACTION (Updates)
        
        // A. Update Order Status
        order.status = "Paid";
        order.paymentMethod = paymentMethod;
        await order.save();

        // B. Update Table Status (Make it available)
        if (order.table) {
            await tableModel.findByIdAndUpdate(order.table, { status: "Available" });
        }

        // C. Update Session Total Sales
        await sessionModel.findByIdAndUpdate(order.session, {
            $inc: { totalSales: amount || order.totalAmount }
        });

        res.status(200).json({
            message: `Payment successful via ${paymentMethod}`,
            payment,
            orderStatus: order.status
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}