const auth = (req, res, next) => {
  const token = req.query.token;

  if (token !== "xyz123") {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  next();
};

module.exports = auth;