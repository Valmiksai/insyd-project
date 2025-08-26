const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const url = require('url');

// --- Initialization ---
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// --- Database Setup ---
const db = new sqlite3.Database('./notifications.db', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipient_id INTEGER NOT NULL,
      sender_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// --- WebSocket Connection Handling ---
// We'll store connected clients in a map with userId as the key
const clients = new Map();

wss.on('connection', (ws, req) => {
  const parameters = new URLSearchParams(url.parse(req.url).search);
  const userId = parseInt(parameters.get('userId'), 10);

  if (userId) {
    clients.set(userId, ws);
    console.log(`Client connected with userId: ${userId}`);
  }

  ws.on('close', () => {
    if (userId) {
      clients.delete(userId);
      console.log(`Client with userId: ${userId} disconnected`);
    }
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});


// --- API Endpoints ---

// Endpoint to trigger a notification
app.post('/notify', (req, res) => {
  const { recipient_id, sender_id, message } = req.body;

  if (!recipient_id || !sender_id || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const stmt = db.prepare('INSERT INTO notifications (recipient_id, sender_id, message) VALUES (?, ?, ?)');
  stmt.run(recipient_id, sender_id, message, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const newNotification = {
      id: this.lastID,
      recipient_id,
      sender_id,
      message,
      is_read: 0,
      timestamp: new Date().toISOString(),
    };

    // If the recipient is connected, send the notification via WebSocket
    const recipientSocket = clients.get(recipient_id);
    if (recipientSocket && recipientSocket.readyState === WebSocket.OPEN) {
      recipientSocket.send(JSON.stringify(newNotification));
    }

    res.status(201).json({ message: 'Notification created', notification: newNotification });
  });
  stmt.finalize();
});

// Endpoint to get all notifications for a user
app.get('/notifications/:userId', (req, res) => {
  const { userId } = req.params;
  db.all('SELECT * FROM notifications WHERE recipient_id = ? ORDER BY timestamp DESC', [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// --- Start Server ---
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
