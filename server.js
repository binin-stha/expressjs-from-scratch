const http = require("http");
const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

const PORT = process.env.port || 3500;

const server = http.createServer((req, res) => {
  //   console.log(res.end(path.join(__filename, "views", "index.html")));  -> this returned the file path and not load the contents from the file, not as intended
  console.log(req.url, req.method);

  let filePath;

  if (req.url === "/" || req.url === "/index.html") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    filePath = path.join(__dirname, "views", "index.html");
    fs.readFile(filePath, "utf-8", (err, data) => {
      if (err) res.end(err.message);
      res.end(data);
    });
  } else if (req.url.startsWith("/img")) {
    filePath = path.join(__dirname, req.url);
    res.statusCode = 200;
    let contentType =
      path.extname(req.url) === ".png" ? "image/png" : "image/jpeg";
    res.setHeader("Content-Type", contentType);
    fs.readFile(filePath, (err, data) => {
      if (err) res.end(err.message);
      res.end(data);
    });
  } else if (req.url.startsWith("/css")) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/css");
    filePath = path.join(__dirname, req.url);
    fs.readFile(filePath, "utf-8", (err, data) => {
      if (err) res.end(err.message);
      res.end(data);
    });
  }
});

server.listen(PORT, () => {
  console.log(`server has started on port: ${PORT}`);
});

/*
  if (req.url === "/" || req.url === "/index.html") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    filePath = path.join(__dirname, "views", "index.html");
    fs.readFile(filePath, "utf-8", (err, data) => {
      res.end(data);
    });
  } else if (req.url === "img/pokhara.jpeg" || req.url === "img/phewa.jpg") {
    res.statusCode = 200;
    let contentType =
      req.url === "img/pokhara.jpeg" ? "image/jpeg" : "image/jpg";
    res.setHeader("Content-Type", contentType);
    filePath = path.join(__dirname, req.url);
    fs.readFile(filePath, "", (err, data) => {
      console.log("image detected");
      res.end(data);
    });
  }
  */
