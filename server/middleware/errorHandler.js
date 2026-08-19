class AppException extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

const errorHandler = (err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: 0,
    message: err.message || "Internal Server Error",
  });
};

module.exports = {
  AppException,
  errorHandler,
};