import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "orders",
        required: true
    },
    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "sessions",
        required: true
    },
    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    paymentMethod: {
        type: String,
        enum: ["Cash", "PayPal", "Card", "UPI"],
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Completed", "Failed", "Refunded"],
        default: "Pending"
    },
    // Store the PayPal Order ID or Transaction ID here
    transactionId: {
        type: String,
        unique: true,
        sparse: true // Allows multiple 'null' values if transactionId isn't provided yet
    },
    paidAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

const paymentModel = mongoose.model("payments", paymentSchema);
export default paymentModel;