import "./env.js";
import ConnectDB from "./connectdb.js";
import { app } from "./app.js";
import { createServer } from "node:http";
import { initSocket } from "./socket.js";

const PORT = process.env.PORT || 8000;

ConnectDB()
  .then(() => {
    const httpServer = createServer(app);
    initSocket(httpServer);

    httpServer.listen(PORT, () => {
      console.log(`Backend is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Startup error:", err);
  });
