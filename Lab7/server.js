const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({ secret: 'secretKey', resave: false, saveUninitialized: false }));
app.use(express.json());
const users = [{ username: 'admin', password: 'password' }];
app.post('/login', (req, res) => {
    const user = users.find(u => u.username === req.body.username && u.password === req.body.password);
    if (user) {
        req.session.user = user;
        res.send('Login successful');
    } else {
        res.status(401).send('Invalid credentials');
    }
});
app.get('/dashboard', (req, res) => {
    if (req.session.user) {
        res.send('Welcome to the dashboard');
    } else {
        res.status(401).send('Please login to access the dashboard');
    }
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
