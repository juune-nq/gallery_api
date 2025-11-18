// server.js (or index.js)

// 1. IMPORT (Require) Express
// Node.js uses 'require' by default for module imports.
const express = require('express');
const app = express();
const port = 5000; // Choose a port (e.g., 5000)

// 2. MIDDLEWARE: To parse JSON bodies (for POST requests)
app.use(express.json());

// 3. MIDDLEWARE: To allow the React app to access this server
// This is critical for development when the React app is on a different port (e.g., 3000)
// For production, you might configure this differently.
const cors = require('cors');
app.use(cors());

// 4. Define an API Endpoint (Route)
app.get('/api/users', (req, res) => {
    // This is the data the server sends back
    const users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ];
    // Express automatically converts JavaScript objects to JSON format
    res.json(users);
});

// 5. Start the server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});