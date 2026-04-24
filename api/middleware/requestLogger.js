const { randomUUID } = require("crypto");

function requestLogger(req, res, next) {
  req.requestId = randomUUID();

  console.log(`REQUEST ${req.requestId} ${req.method} ${req.path}`);

  next();
}

module.exports = requestLogger;