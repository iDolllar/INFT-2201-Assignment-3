/**
 * Assignment 3 – Secure API (JWT, RBAC, Logging, Rate Limiting)
 * Name: Aadithkeshev Anushayamunaithuraivan
 * Student ID: 100715113
 * Date: April 24, 2026
 */
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "CHANGE_ME_BEFORE_SUBMISSION";

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next({
      error: "AuthenticationError",
      message: "Missing or invalid Authorization header",
      statusCode: 401
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    next({
      error: "AuthenticationError",
      message: "Invalid or expired token",
      statusCode: 401
    });
  }
}

module.exports = authenticateJWT;