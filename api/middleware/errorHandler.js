function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;

  const error = err.error || (
    statusCode === 401 ? "AuthenticationError" :
    statusCode === 403 ? "ForbiddenError" :
    statusCode === 404 ? "NotFoundError" :
    statusCode === 429 ? "RateLimitError" :
    "InternalServerError"
  );

  const message = statusCode === 500
    ? "An unexpected error occurred."
    : err.message || "An error occurred.";

  console.error(`Unhandled error for request ${req.requestId}`, err);

  res.status(statusCode).json({
    error,
    message,
    statusCode,
    requestId: req.requestId || null,
    timestamp: new Date().toISOString()
  });
}

module.exports = errorHandler;