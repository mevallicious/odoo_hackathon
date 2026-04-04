import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    productName: { type: String, required: true },
    category: { 
        type: String, 
        required: true, 
        enum: ['Pizza', 'Burger', 'Coffee', 'Dessert', 'Beverages'] 
    },
    price:{
        type: Number,
        required: true 
    },
    tax:{
        type: Number,
        default: 5 
    }, 
    isKitchenItem:{ 
        type: Boolean, 
        default: true 
    }, 
    variants: [{
        name: { type: String },
        extraPrice: { type: Number, default: 0 } 
    }],
    image: { type: String }, 
    active: { type: Boolean, default: true }
}, { timestamps: true });

const productModel = mongoose.model("products", productSchema);

export default productModel;