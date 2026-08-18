const http = require("http");
const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

const PORT = process.env.port || 3500;

const server = http.createServer((req, res) => {
  console.log(res.end("sever has started."));
});

server.listen(PORT, () => {
  console.log(`server has started on port: ${PORT}`);
});
