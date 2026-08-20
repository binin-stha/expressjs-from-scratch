const { format } = require("date-fns");
const { v4: uuid } = require("uuid");
const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

const logEvents = async (message, fileName) => {
  const dateTime = format(new Date(), "yyyy/mm/dd\thh:mm:ss");
  const log = `${dateTime}\t${uuid()}\t${message}\n`;

  try {
    if (!fs.existsSync(path.join(__dirname, "..", "logs"))) {
      fs.mkdir(path.join(__dirname, "..", "logs"), () => {
        console.log("folder created.");
      });
    }
    let filePath = path.join(__dirname, "..", "logs", fileName);
    await fsPromises.appendFile(filePath, log);
    console.log("logged successfully.");
  } catch (err) {
    console.log(err.message);
    console.log("There is error somewhere");
  }
};

const logger = (req, res, next) => {
  logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, "reqLog.txt");
  console.log(`${req.method} ${req.path}`);

  next();
};

module.exports = { logEvents, logger };
