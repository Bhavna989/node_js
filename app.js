require ('dotenv').config();

const express = require('express');
const app = express();
const PORT = 5000 || process.env.PORT; // inorder to use the port from environment variable if available, otherwise default to 5000

// app.use(express.json());

app.get('', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});