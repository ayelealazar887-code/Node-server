const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    res.setHeader('Content-Type', 'text/plain')

    res.write('hello, ninjas');
    res.end();
    
    let path = '/view/';

    switch(req.url) {
        case '/':
            path+='index.html'
            res.statusCode = 200
            break;
        case '/blog':
            path+='index.html'
            res.statusCode = 200
            break;
        case '/about':
            path+='index.html'
            res.statusCode = 200
            break;
        default:
            path+='404.html'
            res.statusCode = 404
            break;
    }
    fs.readFile(path, (err, data) => {
        fs.writeFile(data)
        res.end()
    })
})
server.listen(3000,() => {
    console.log('listening for request on port 3000')
})