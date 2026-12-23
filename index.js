const http = require('http');
const bedrock = require('bedrock-protocol');

const HOST = 'mineone.mineserver.uno';
const PORT = 50492;
const USERNAME = 'AwayBud(bot)';

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is active');
}).listen(process.env.PORT || 3000);

function startBot() {
  const client = bedrock.createClient({
    host: HOST,
    port: PORT,
    username: USERNAME,
    offline: true
  });

  client.on('spawn', () => {
    console.log('Bot joined the server');
  });

  client.on('disconnect', (reason) => {
    console.log('Disconnected:', reason);
    setTimeout(startBot, 10000);
  });

  client.on('error', (err) => {
    console.log('Error:', err.message);
  });
}

startBot();
