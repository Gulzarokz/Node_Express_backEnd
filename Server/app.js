const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Home page");
  } else if (req.url === "/api-users") {
    const obj = {
      name: "John",
      age: 30,
      city: "New York",
      email: "test@123",
    };
    const jsonObj = JSON.stringify(obj);
    console.log(jsonObj);

    res.writeHead(200, { "content-type": "application/json" });
    res.end(jsonObj);
  } else if (req.url === "/login") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("login successfully");
  } else if (req.url === "/register") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("register successfully");
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("404!");
  }
});

server.listen(9000, () => {
  console.log("server listen at port 9000");
});
