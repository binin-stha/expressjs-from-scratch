const express = require("express");
const app = express();
const path = require("path");

// app.get("^/$|/index(.html)?", (req, res) => {
//   //   res.sendFile("./views/index.html", { root: __dirname });
//   res.sendFile(path.join(__dirname, "views", "index.html"));
// });

app.get(["/", "/index", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get(["/new-page", "/new-page.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "new-page.html"));
});

app.get(["/old-page", "/old-page.html"], (req, res) => {
  res.redirect(301, "/new-page"); // express send 302 status code by default but i want 301
});

app.get(
  ["/hello", "/hello.html"],
  (req, res, next) => {
    console.log("Attempt to load hello.html");
    next();
  },
  (req, res) => {
    res.send("hello world");
  },
);

// smaple chaining route handlers
const one = (req, res, next) => {
  console.log("one");
  next();
};

const two = (req, res, next) => {
  console.log("two");
  next();
};

const three = (req, res) => {
  console.log("three");
  res.send("Finished");
};

app.get(["/chain", "/chain.html"], [one, two, three]);

app.get("/*splat", (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});

const PORT = process.env.port || 3500;

app.listen(PORT, () => console.log("Server running on port ${PORT}"));
