const express = require("express");
const router = express.Router();

const path = require("path");

router.get(["/", "/index", "/index.html"], (req, res) => {
  //   res.sendFile("./views/index.html", { root: __dirname });
  res.sendFile(path.join(__dirname, "..", "views", "index.html"));
});

router.get(["/new-page", "/new-page.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "new-page.html"));
});

router.get(["/old-page", "/old-page.html"], (req, res) => {
  res.redirect(301, "/new-page"); // express send 302 status code by default but i want 301
});

module.exports = router;
