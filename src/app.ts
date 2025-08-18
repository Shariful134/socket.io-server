import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
export  const server = createServer(app);
const io = new Server(server, {
  cors:{origin:"http://localhost:5173"}
});




io.on('connection', (socket) => {
  console.log(` user connected: ${socket.id}`);


  socket.on("addTodo",(data)=>{
    console.log(data)
  })
  // socket.emit("addTodo", {
  //   id:"1",
  //   title:"Task is 1",
  //   description:"helo "
  // })
  socket.on('disconnect', () => {
    console.log('user disconnected');
  });

  
});



