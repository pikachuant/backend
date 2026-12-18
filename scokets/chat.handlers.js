import mongoose from "mongoose";
import { Message } from "../models/message.model.js";
import { User } from "../models/user.model.js";
import { Socket } from "socket.io";

export const registerChatHandlers=(io,socket)=>{
    const me=socket.user._id

    socket.on("chat:send",async (payload,ack)=>{
        const { to, text } = payload;

        const message=await Message.create({
            from:me,
            to,
            text
        })

        ack({ok:true,message})

        io.to(`user:${to}`)
            .timeout(5000)
            .emit("chat:receive",message,(err,response)=>{
                
            })

    })


}