/**
 * Assignment 3 – Secure API (JWT, RBAC, Logging, Rate Limiting)
 * Name: Aadithkeshev Anushayamunaithuraivan
 * Student ID: 100715113
 * Date: April 24, 2026
 */
const requests = new Map();

const MAX = parseInt(process.env.RATE_LIMIT_MAX || "5", 10);
const WINDOW_SECONDS = parseInt(process.env.RATE_LIMIT_WINDOW_SECONDS || "60", 10);

function rateLimit(req, res, next) {
  const key = req.user ? `user:${req.user.userId}` : `ip:${req.ip}`;
  const now = Date.now();
  const windowMs = WINDOW_SECONDS * 1000;

  const record = requests.get(key) || {
    count: 0,
    windowStart: now
  };

  if (now - record.windowStart > windowMs) {
    record.count = 0;
    record.windowStart = now;
  }

  record.count += 1;
  requests.set(key, record);

  if (record.count > MAX) {
    const retryAfter = Math.ceil((windowMs - (now - record.windowStart)) / 1000);

    res.set("Retry-After", String(retryAfter));

    return next({
      error: "RateLimitError",
      message: "Too many requests. Please try again later.",
      statusCode: 429,
      retryAfter
    });
  }

  next();
}

module.exports = rateLimit;