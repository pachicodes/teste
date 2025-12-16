const express = require('express');
const path = require('path');
const app = express();
const routes = require('./routes');

app.use(express.json());
app.use('/api', routes);

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// Define a root route
app.get('/', (req, res) => {
    res.send('Welcome to the Sustainability API!');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});