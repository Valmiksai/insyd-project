import React, { useState, useEffect } from 'react';

// --- Configuration ---
const API_URL = 'http://localhost:3001'; // Backend server URL
const WEBSOCKET_URL = 'ws://localhost:3001';

// --- Main App Component ---
export default function App() {
  const [userId, setUserId] = useState(1); // Simulating logged-in user with ID 1
  const [notifications, setNotifications] = useState([]);
  const [recipientId, setRecipientId] = useState('');
  const [message, setMessage] = useState('');

  // --- Effect to fetch initial notifications and set up WebSocket ---
  useEffect(() => {
    // Fetch historical notifications
    const fetchNotifications = async () => {
      try {
        const response = await fetch(`${API_URL}/notifications/${userId}`);
        if (response.ok) {
          const data = await response.json();
          setNotifications(data);
        } else {
          console.error('Failed to fetch notifications');
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();

    // Set up WebSocket connection
    const ws = new WebSocket(`${WEBSOCKET_URL}?userId=${userId}`);

    ws.onopen = () => {
      console.log('WebSocket connection established');
    };

    ws.onmessage = (event) => {
      const newNotification = JSON.parse(event.data);
      setNotifications((prevNotifications) => [newNotification, ...prevNotifications]);
    };

    ws.onclose = () => {
      console.log('WebSocket connection closed');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      ws.close();
    };
  }, [userId]);

  // --- Function to send a test notification ---
  const sendNotification = async (e) => {
    e.preventDefault();
    if (!recipientId || !message) {
      alert('Please enter a recipient ID and a message.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/notify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender_id: userId,
          recipient_id: parseInt(recipientId, 10),
          message: message,
        }),
      });

      if (response.ok) {
        console.log('Notification sent successfully');
        setRecipientId('');
        setMessage('');
      } else {
        console.error('Failed to send notification');
      }
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Insyd Notification POC</h1>
      <div style={{ marginBottom: '20px' }}>
        <strong>Your User ID:</strong> {userId}
      </div>

      {/* --- Form to Send Notifications --- */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
        <h2>Send a Test Notification</h2>
        <form onSubmit={sendNotification}>
          <div>
            <label>Recipient User ID:</label>
            <input
              type="number"
              value={recipientId}
              onChange={(e) => setRecipientId(e.target.value)}
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </div>
          <div style={{ marginTop: '10px' }}>
            <label>Message:</label>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ marginLeft: '10px', padding: '5px', width: '300px' }}
            />
          </div>
          <button type="submit" style={{ marginTop: '10px', padding: '8px 12px' }}>
            Send Notification
          </button>
        </form>
      </div>

      {/* --- Display Notifications --- */}
      <div>
        <h2>Your Notifications</h2>
        {notifications.length > 0 ? (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {notifications.map((notif) => (
              <li key={notif.id} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px' }}>
                <p><strong>From User {notif.sender_id}:</strong> {notif.message}</p>
                <small>{new Date(notif.timestamp).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>No notifications yet.</p>
        )}
      </div>
    </div>
  );
}
