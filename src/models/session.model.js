import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    status: {
        type: String,
        enum: ["Opened", "Closing_Control", "Closed"],
        default: "Opened"
    },

    openingBalance: {
        type: Number,
        required: true, 
        default: 0 
    },
    totalSales: {
        type: Number,
        default: 0 
    },
    theoreticalClosingBalance: {
        type: Number,
        default: 0 
    },
    realClosingBalance: {
        type: Number,
        default: 0 
    },
    difference: {
        type: Number,
        default: 0
    },

    openedAt: {
        type: Date,
        default: Date.now
    },
    closedAt: {
        type: Date
    }
}, { timestamps: true });

const sessionModel = mongoose.model("sessions", sessionSchema);
export default sessionModel;

