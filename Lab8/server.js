const express = require('express');
const mongoose = require('mongoose');
const app = express();

mongoose.connect('mongodb://localhost:27017/');

const userSchema = new mongoose.Schema({ name: String, age: Number });
const User = mongoose.model('User', userSchema);

app.use(express.json());

app.post('/adduser', async (req, res) => {
    try {
        const newUser = new User({ name: req.body.name, age: req.body.age });
        await newUser.save(); // no callback, just await
        res.send('User saved successfully');
    } catch (err) {
        res.status(500).send('Error saving user: ' + err.message);
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
