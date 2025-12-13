const express = require('express');
const app = express();
app.set('view engine', 'ejs');
app.get('/', (req, res) => {
    res.render('index', { title: 'Welcome Page', message: 'Hello, World!' });
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
