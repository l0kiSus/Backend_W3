const logger = (req, res, next) => {
  console.log("----- REQUEST LOG -----");
  console.log("Method:", req.method);
  console.log("Path:", req.path);
  console.log("Query Params:", req.query);
  console.log("Timestamp:", new Date().toISOString());
  console.log("-----------------------");

  next();
};

module.exports = logger;