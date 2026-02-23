const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Login API Route
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Dummy logic for authentication
    if (email === "admin@campus.edu" && password === "password123") {
        res.status(200).json({ message: "Login Successful!" });
    } else {
        res.status(401).json({ error: "Invalid Credentials" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});