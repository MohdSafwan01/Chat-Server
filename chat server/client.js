const net = require('net');
const readline = require('readline');

const client = new net.Socket();
client.connect(5000, '127.0.0.1', () => {
  console.log('Connected to chat server');
});

client.on('data', (data) => {
  console.log(data.toString());
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (input) => {
  client.write(input);
});
