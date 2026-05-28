const validateQuery = (req, res, next) => {
  const { minCredits, maxCredits } = req.query;

  // Check if minCredits is an integer
  if (
    minCredits &&
    isNaN(minCredits)
  ) {
    return res.status(400).json({
      error: "minCredits must be a valid integer",
    });
  }

  // Check if maxCredits is an integer
  if (
    maxCredits &&
    isNaN(maxCredits)
  ) {
    return res.status(400).json({
      error: "maxCredits must be a valid integer",
    });
  }

  // Check invalid range
  if (
    minCredits &&
    maxCredits &&
    Number(minCredits) > Number(maxCredits)
  ) {
    return res.status(400).json({
      error: "minCredits cannot be greater than maxCredits",
    });
  }

  next();
};

module.exports = validateQuery;