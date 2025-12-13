const http = require('http');
const greet = require('./greetings');
const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(greet('Student'));
});
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});
