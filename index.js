const express = require('express')
require('dotenv').config()
const dbconnet= require('./config/db.js')
const userroute =require('./routes/userroute.js')
const chatroutes = require('./routes/chatroutes.js')
const messageroute = require('./routes/messageroute.js')
const { Server } = require('socket.io') 
const { createServer } = require('http');
const app = express()

const httpserver = createServer(app)
app.use(express.json())
app.use(express.urlencoded({extended:true})) 
dbconnet()
const PORT = process.env.PORT
app.use('/user', userroute)
app.use(chatroutes)
app.use(messageroute)


const io = new Server(httpserver,{
  pingTimeout: 60000,
  cors:{
    
    origin: 'http://localhost:6000',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
},
});
  io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  
  // Example: Joining a specific chat room
  socket.on("join_chat", (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room: ${room}`);
 });
      // Example: Sending a message to a specific room
  socket.on("new_message", (newMessageReceived) => {
    const chat = newMessageReceived.chat;
    if (!chat.users) return console.log("Chat users not defined");

    // Emit to everyone in the room except the sender
    socket.in(chat._id).emit("message_received", newMessageReceived);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
  })

httpserver.listen(PORT, (()=>{
    console.log(`server is started on ${PORT}`)
}));

