import mongoose from "mongoose";

const tableSchema = new mongoose.Schema({
    tableNumber: { type: String, required: true },
    capacity: { type: Number, default: 2 },
    floor: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "floors", 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['Available', 'Occupied', 'Reserved'], 
        default: 'Available' 
    }
}, { timestamps: true });

const tableModel = mongoose.model("tables", tableSchema);
export default tableModel;