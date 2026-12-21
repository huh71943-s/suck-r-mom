// language: JavaScript, file: server.js, target: Node.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve the file.hta when someone visits the root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'file.hta'));
});

// Optional: a simple health/ping route to confirm the server is up
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// If file.hta needs to send data to the server, this handles it
app.post('/api/data', (req, res) => {
  const data = req.body;
  console.log('Received:', data);
  res.json({ received: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
