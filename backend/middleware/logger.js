// Prints every request in the console, it helps me when I debug
const logger = (req, res, next) => {
  console.log(`Incoming Request: ${req.method} ${req.url}`);
  next(); // without next() the request will stop here
};

module.exports = logger;
