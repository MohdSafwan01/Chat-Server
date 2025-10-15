const repl = require('repl');
const fs = require('fs');

const r = repl.start('chat-repl> ');

r.context.showLogs = function () {
  console.log(fs.readFileSync('chat.log', 'utf8'));
  console.log('--- End of logs ---');
};

r.context.clearLogs = function () {
  fs.writeFileSync('chat.log', '');
  console.log('Chat logs cleared.');
};
