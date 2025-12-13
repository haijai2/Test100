const fs = require('fs');
function readFileWithCallback(callback) {
    fs.readFile('sample.txt', 'utf8', (err, data) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, data);
        }
    });
}
readFileWithCallback((err, data) => {
    if (err) {
        console.error('Error reading file:', err);
    } else {
        console.log('File contents:', data);
    }
});
