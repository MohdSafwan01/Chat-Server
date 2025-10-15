const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.readFile('chat.log', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Error reading chat log');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write('<h1>Chat Logs</h1><pre>' + data + '</pre>');
      res.end();
    }
  });
});

server.listen(3000, () => {
  console.log('Web server running at http://localhost:3000');
});
