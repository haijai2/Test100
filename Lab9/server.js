const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({ secret: 'secretKey', resave: false, saveUninitialized: false }));
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Home Page');
});
app.get('/login', (req, res) => {
    res.send('Login Page');
});
app.post('/login', (req, res) => {
    if (req.body.username === 'admin' && req.body.password === 'password') {
        req.session.user = req.body.username;
        res.redirect('/dashboard');
    } else {
        res.status(401).send('Invalid credentials');
    }
});
app.get('/dashboard', (req, res) => {
    if (req.session.user) {
        res.send('Welcome to the Dashboard');
    } else {
        res.status(401).send('Please log in to access the dashboard');
    }
});
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
