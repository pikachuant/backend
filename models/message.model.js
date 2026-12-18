import mongoose from "mongoose"

const messageSchema= new mongoose.Schema({
    from:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    to:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text:{
        type: String, 
        required: true, 
        trim: true, 
        maxlength: 2000
    },
    status: { 
        type: String,
        enum: ["sent", "delivered", "read"], 
        default: "sent" 
    },
    deliveredAt: Date,
    readAt: Date,
},{timestamps:true})

messageSchema.index({ from: 1, to: 1, createdAt: -1 });
messageSchema.index({ to: 1, status: 1 });

export const Message = mongoose.model("Message", messageSchema)