/**
 * Assignment 3 – Secure API (JWT, RBAC, Logging, Rate Limiting)
 * Name: Aadithkeshev Anushayamunaithuraivan
 * Student ID: 100715113
 * Date: April 24, 2026
 */
const express = require("express");
const jwt = require("jsonwebtoken");
const users = require("../data/users");

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "CHANGE_ME_BEFORE_SUBMISSION";

router.post("/login", (req, res, next) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return next({
      error: "AuthenticationError",
      message: "Invalid username or password",
      statusCode: 401
    });
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role
    },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

module.exports = router;