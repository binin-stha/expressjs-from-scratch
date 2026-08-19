const http = require("http");
const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

const logEvents = require("./logEvents");
const eventEmitter = require("events");

class Emitter extends eventEmitter {}

const myEmitter = new Emitter();

myEmitter.on("log", (msg, fileName) => {
  logEvents(msg, fileName);
});
myEmitter.on("err", (msg, fileName) => {
  logEvents(msg, fileName);
});

const PORT = process.env.port || 3500;

const serveFile = async (filePath, contentType, response) => {
  try {
    const rawData = await fsPromises.readFile(
      filePath,
      !contentType.includes("image") ? "utf-8" : "",
    );
    const data =
      contentType === "application/json" ? JSON.parse(rawData) : rawData;
    response.writeHead(filePath.includes("404.html") ? 404 : 200, {
      "Content-Type": contentType,
    });
    response.end(
      contentType === "application/json" ? JSON.stringify(data) : data,
    );
  } catch (err) {
    console.error(err);
    myEmitter.emit("err", `${err.name}: ${err.message}`, "ErrorLogs.txt");
  }
};

const server = http.createServer((req, res) => {
  //   console.log(res.end(path.join(__filename, "views", "index.html")));  -> this returned the file path and not load the contents from the file, not as intended
  console.log(req.url, req.method);
  myEmitter.emit("log", `${req.url}\t${req.method}`, "RequstLogs.txt");

  const extension = path.extname(req.url);

  let contentType;

  switch (extension) {
    case ".css":
      contentType = "text/css";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".json":
      contentType = "application/json";
      break;
    case ".jpg" || ".jpeg":
      contentType = "image/jpeg";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".txt":
      contentType = "text/plain";
      break;
    default:
      contentType = "text/html";
  }

  let filePath =
    contentType === "text/html" && req.url === "/"
      ? path.join(__dirname, "views", "index.html")
      : contentType === "text/html" && req.url.slice(-1) === "/"
        ? path.join(__dirname, "views", req.url, "index.html")
        : contentType === "text/html"
          ? path.join(__dirname, "views", req.url)
          : path.join(__dirname, req.url);

  // makes the .html extension not required in the browser
  if (!extension && req.url.slice(-1) !== "/") filePath += ".html";

  if (fs.existsSync(filePath)) {
    // serve the file
    serveFile(filePath, contentType, res);
  } else {
    // 404
    // 301 redirect

    switch (path.parse(filePath).base) {
      case "old.html":
        res.writeHead(301, { Location: "/new-page.html" });
        res.end();
        break;
      case "www-page.html":
        res.writeHead(301, { Location: "/" });
        res.end;
        break;
      default:
        serveFile(path.join(__dirname, "views", "404.html"), "text/html", res);
    }
  }
});

server.listen(PORT, () => {
  console.log(`server has started on port: ${PORT}`);
});

// the below code can be used too but its very static and have to check for every possible url request, so a big hassle. Not efficient but does works.
/*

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
  } else if (req.url === "/about.html") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    filePath = path.join(__dirname, "views", "about.html");
    fs.readFile(filePath, "utf-8", (err, data) => {
      if (err) res.end(err.message);
      res.end(data);
    });
  }

*/
