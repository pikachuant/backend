import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import cookie from "cookie";
import { registerChatHandlers } from "../sockets/chat.handlers.js";


let io;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN,
      credentials: true,
    },
  });-
  

  io.use((socket, next) => {
    try {
      const cookies = cookie.parse(socket.handshake.headers.cookie || "");
      const token = cookies.accessToken || socket.handshake.auth?.token;
      if (!token) return next(new Error("Unauthorized"));
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      socket.user = { _id: decoded._id };
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    console.log("Connected", socket.id, "User:", socket.user._id);

    socket.join(`user:${socket.user._id}`);
    
    registerChatHandlers(io,socket)

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
    });
  });

  return io;
  
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io not initialised");
  return io;
}; //simply acces io whichi is filled by the initshockt and who ever need to access io then by the getio() fucntion
