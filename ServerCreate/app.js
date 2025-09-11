// const http = require('http');

const server = http.createServer((req, res)=>{
      res.writeHead(200,{'content-type': 'text/plain'})
      res.end("Hell, I m coming from server side");
})

server.listen(9000, ()=>{
      console.log("server listen at port 9000");
      
})