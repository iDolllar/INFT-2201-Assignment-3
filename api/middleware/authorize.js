function authorize(policy) {
  return (req, res, next) => {
    const allowed = policy(req.user, req.mail);

    if (!allowed) {
      return next({
        error: "ForbiddenError",
        message: "You do not have permission to access this resource",
        statusCode: 403
      });
    }

    next();
  };
}

module.exports = authorize;