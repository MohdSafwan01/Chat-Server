const net = require('net');
const fs = require('fs');
const EventEmitter = require('events');
const { Buffer } = require('buffer');

class ChatEvents extends EventEmitter {}
const chat = new ChatEvents();
const server = net.createServer();
let clients = [];

server.on('connection', (socket) => {
  clients.push(socket);
  socket.write('Welcome to the Chat Server!\n');
  console.log('New client connected.');
  chat.emit('userJoined');
  socket.on('data', (data) => {
    const message = data.toString().trim();
    console.log('Message received:', message);
    chat.emit('messageReceived', message);
    for (const client of clients) {
      if (client !== socket) client.write(`User: ${message}\n`);
    }
  });
  socket.on('end', () => {
    clients = clients.filter(c => c !== socket);
    console.log('Client disconnected.');
  });
});

chat.on('messageReceived', (msg) => {
  const timestamp = new Date().toLocaleTimeString(); // e.g., "14:35:20"
  fs.appendFileSync('chat.log', `[${timestamp}] ${msg}\n`);
});


chat.on('userJoined', () => {
  console.log('A new user has joined the chat!');
});

server.listen(5000, () => {
  console.log('Chat server running on port 5000');
});
