const fs = require('fs');
const userData = {
    name: 'Alice',
    age: 25,
    city: 'Wonderland'
};
// Write data to JSON file
fs.writeFile('user.json', JSON.stringify(userData), (err) => {
    if (err) throw err;
    console.log('Data written to file');
    // Read data from JSON file
    fs.readFile('user.json', 'utf8', (err, data) => {
        if (err) throw err;
        console.log('Data read from file:', JSON.parse(data));
    });
});

