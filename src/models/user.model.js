import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    role: { 
        type: String, 
        enum: ['User', 'Staff', 'Admin'],
        default: 'User' 
    },
    active:{ 
        type: Boolean,
        default: true 
    },
    createdAt: {
        type: Date, 
        default: Date.now 
    }
},{
    timestamps:true  
})

const userModel = mongoose.model("users",userSchema)

export default userModel