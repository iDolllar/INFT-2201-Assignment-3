# INFT-2201 Assignment 3 – Secure Mail API

## Overview

This assignment is basically building on a simple mail API, but adding security features.

I added authentication using JWT, role-based access control (RBAC), logging, rate limiting, and better error handling.

---

## Features

* Users can log in and get a JWT token
* Protected routes require a token
* Admin users can view all mail
* Regular users can only view their own mail
* Each request gets a request ID for logging
* Rate limiting prevents too many requests
* Errors are handled in one place with consistent responses

---

## Technologies Used

* Node.js
* Express
* Docker
* JWT (jsonwebtoken)

---

## How it Works

Users log in using `/auth/login` and get a token.

That token is then sent in the Authorization header:

Authorization: Bearer <token>

The server checks the token and decides what the user is allowed to see based on their role.

---

## Access Rules

* Admin → can see all mail
* User → can only see their own mail

---

## Example

Login:

POST /auth/login

```json
{
  "username": "user1",
  "password": "user123"
}
```

Use token:

GET /mail/2
Authorization: Bearer <token>

---

## Rate Limiting

If too many requests are made, the API will block requests temporarily and return a 429 error.

---

## Error Handling

All errors return a JSON response like this:

```json
{
  "error": "ErrorType",
  "message": "Description",
  "statusCode": 400,
  "requestId": "...",
  "timestamp": "..."
}
```

---

## AI Usage Declaration

I used ChatGPT during this assignment mainly for debugging and understanding how JWT, RBAC, logging, and rate limiting should be implemented.

I also used it to help fix Docker issues and connect everything together.

All code was tested by me, and I made sure I understood how everything works before submitting.
