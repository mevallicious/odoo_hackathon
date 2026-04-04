import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    product: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "products", 
        required: true 
    },
    name: String, 
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }, 
    subtotal: { type: Number, required: true },
    notes: { type: String } 
});

const orderSchema = new mongoose.Schema({
    orderNumber: { 
        type: String, 
        unique: true, 
        required: true 
    }, 
    session: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "sessions", 
        required: true 
    },
    waiter: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "users", 
        required: true 
    },
    table: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "tables" 
    },
    
    items: [orderItemSchema],
    
    totalAmount: { type: Number, default: 0 },
    
    status: {
        type: String,
        enum: ["Draft", "Pending", "Preparing", "Ready", "Delivered", "Paid", "Cancelled"],
        default: "Draft"
    },
    
    paymentMethod: {
        type: String,
        enum: ["Cash", "Card", "UPI", "Pending"],
        default: "Pending"
    }
}, { timestamps: true });

// Auto-calculate totalAmount before saving
orderSchema.pre("save", function() {
    this.totalAmount = this.items.reduce((acc, item) => acc + item.subtotal, 0);
    
});

const orderModel = mongoose.model("orders", orderSchema);
export default orderModel;