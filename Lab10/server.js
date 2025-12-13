const express = require('express');
const mongoose = require('mongoose');
const app = express();

// ✅ No deprecated options
mongoose.connect('mongodb://localhost/employeedb');

const employeeSchema = new mongoose.Schema({
    name: String,
    position: String,
    department: String
});
const Employee = mongoose.model('Employee', employeeSchema);

app.use(express.json());

// CREATE
app.post('/employees', async (req, res) => {
    try {
        const employee = new Employee(req.body);
        await employee.save(); // ✅ await instead of callback
        res.send('Employee added successfully');
    } catch (err) {
        res.status(500).send('Error saving employee: ' + err.message);
    }
});

// READ
app.get('/employees', async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (err) {
        res.status(500).send('Error fetching employees: ' + err.message);
    }
});

// UPDATE
app.put('/employees/:id', async (req, res) => {
    try {
        await Employee.findByIdAndUpdate(req.params.id, req.body);
        res.send('Employee updated successfully');
    } catch (err) {
        res.status(500).send('Error updating employee: ' + err.message);
    }
});

// DELETE
app.delete('/employees/:id', async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id); // ✅ updated method
        res.send('Employee deleted successfully');
    } catch (err) {
        res.status(500).send('Error deleting employee: ' + err.message);
    }
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});
