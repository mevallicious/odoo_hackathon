import mongoose from "mongoose";

const floorSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        unique: true, 
    }, 
    active: { 
        type: Boolean, 
        default: true 
    },
    priority: { 
        type: Number, 
        default: 0 
    } 
}, { timestamps: true });

const floorModel = mongoose.model("floors", floorSchema);
export default floorModel;