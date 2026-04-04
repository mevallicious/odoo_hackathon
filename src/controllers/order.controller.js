import orderModel from "../models/order.model.js";
import productModel from "../models/product.model.js";
import sessionModel from "../models/session.model.js";
import tableModel from "../models/table.model.js";

// Helper: Generates a human-readable order number
const generateOrderNumber = async () => {
    const count = await orderModel.countDocuments();
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, ""); // 20260404
    return `ORD-${date}-${(count + 1).toString().padStart(4, "0")}`;
};

export async function createOrder(req, res) {
    try {
        const { tableId, items } = req.body; // items: [{ productId, quantity, notes }]
        const userId = req.user.id;

        // 1. Validate Session: Staff MUST have an open session to sell
        const activeSession = await sessionModel.findOne({ user: userId, status: "Opened" });
        if (!activeSession) {
            return res.status(403).json({ message: "Please open a POS session first." });
        }

        // 2. Price Snapshotting: Fetch real prices from DB (Don't trust the frontend!)
        const processedItems = await Promise.all(items.map(async (item) => {
            const product = await productModel.findById(item.productId);
            if (!product) throw new Error(`Product ${item.productId} not found`);

            return {
                product: product._id,
                name: product.name,
                price: product.price, // Taking the snapshot
                quantity: item.quantity,
                subtotal: product.price * item.quantity,
                notes: item.notes || ""
            };
        }));

        // 3. Create the Order
        const orderNumber = await generateOrderNumber();
        const newOrder = await orderModel.create({
            orderNumber,
            session: activeSession._id,
            waiter: userId,
            table: tableId || null,
            items: processedItems,
            status: "Draft" 
        });

        if (tableId) {
            await tableModel.findByIdAndUpdate(tableId, { status: "Occupied" });
        }

        res.status(201).json({
            message: "Order created successfully",
            order: newOrder
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
} 


export async function getOrderDetails(req, res) {
    try {
        const { orderId } = req.params;

        const order = await orderModel.findById(orderId)
            .populate("waiter", "username role") // Show who took the order
            .populate("table", "tableNumber status") // Show where they are sitting
            .populate("items.product", "name category"); // Show product details

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function updateOrderStatus(req, res) {
    try {
        const { orderId } = req.params;
        const { status } = req.body; // e.g., "Preparing", "Ready", "Delivered"

        // Validation: Don't allow manual status change to "Paid" 
        // (That should only happen via the Payment controller)
        if (status === "Paid") {
            return res.status(400).json({ 
                message: "Please use the payment endpoint to mark an order as Paid." 
            });
        }

        const updatedOrder = await orderModel.findByIdAndUpdate(
            orderId,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json({
            message: `Order status updated to ${status}`,
            order: updatedOrder
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}