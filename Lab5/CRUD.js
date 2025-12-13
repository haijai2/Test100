const express = require('express');
const app = express();
app.use(express.json());
let users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];
// GET request
app.get('/api/users', (req, res) => {
    res.json(users);
});
// POST request
app.post('/api/users', (req, res) => {
    const newUser = { id: users.length + 1, name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});
// PUT request
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found');
    user.name = req.body.name;
    res.json(user);
});
// DELETE request
app.delete('/api/users/:id', (req, res) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1) return res.status(404).send('User not found');
    const deletedUser = users.splice(userIndex, 1);
    res.json(deletedUser);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
