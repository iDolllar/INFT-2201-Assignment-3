# Assignment 3 – Developer Documentation

## 1. Overview

This API provides authenticated access to mail messages for a corporate mail system. It uses JWT authentication, role-based access control (RBAC), request logging with request IDs, rate limiting, and centralized error handling.

---

## 2. Authentication

### Auth Method

This API uses Bearer token authentication with JWTs.

To obtain a token:

POST /auth/login

Request body:
{
"username": "user1",
"password": "user123"
}

Success response:
{
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
}

Tokens expire after 1 hour.

---

### Using the Token

All protected routes require:

Authorization: Bearer <token>

---

## 3. Roles & Access Rules

* admin:

  * Can view all mail messages.

* user:

  * Can only view their own mail messages.

Access table:

/auth/login → POST → admin ✅ user ✅
/status → GET → admin ✅ user ✅
/mail/:id → GET → admin (all mail) ✅ user (own only) ✅

---

## 4. Endpoints

### POST /auth/login

Description:
Authenticates a user and returns a JWT.

Request:
{
"username": "admin",
"password": "admin123"
}

Success response:
{
"token": "JWT_TOKEN_HERE"
}

Error (invalid login):
{
"error": "AuthenticationError",
"message": "Invalid username or password",
"statusCode": 401,
"requestId": "...",
"timestamp": "..."
}

---

### GET /mail/:id

Description:
Returns a mail message by ID.

Requires:
Authorization: Bearer <token>

Access rules:

* Admin can view any mail.
* Users can only view their own mail.

Example success:
{
"id": 2,
"userId": 2,
"subject": "Hello User1",
"body": "Your report is ready."
}

Forbidden example:
{
"error": "ForbiddenError",
"message": "You do not have permission to access this resource",
"statusCode": 403,
"requestId": "...",
"timestamp": "..."
}

Not found example:
{
"error": "NotFoundError",
"message": "Mail not found",
"statusCode": 404,
"requestId": "...",
"timestamp": "..."
}

---

### GET /status

Description:
Checks if the API is running.

No authentication required.

Response:
{
"status": "ok"
}

---

## 5. Rate Limiting

The API limits requests on protected routes.

* Uses userId (if logged in) or IP address.
* Controlled by:

  * RATE_LIMIT_MAX
  * RATE_LIMIT_WINDOW_SECONDS

If exceeded:

{
"error": "RateLimitError",
"message": "Too many requests. Please try again later.",
"statusCode": 429,
"requestId": "...",
"timestamp": "..."
}

Includes a Retry-After header.

---

## 6. Error Response Format

All errors follow this format:

{
"error": "ErrorType",
"message": "Safe explanation",
"statusCode": 400,
"requestId": "...",
"timestamp": "..."
}

Common error types:

* AuthenticationError
* ForbiddenError
* NotFoundError
* RateLimitError
* InternalServerError

---

## 7. Example Flows

### Happy Path

1. Login:
   POST /auth/login

2. Receive token.

3. Access mail:
   GET /mail/2 with Authorization header.

Response:
{
"id": 2,
"userId": 2,
"subject": "Hello User1",
"body": "Your report is ready."
}

---

### Error Path

1. Login as user1.

2. Try:
   GET /mail/1

3. Response:
   {
   "error": "ForbiddenError",
   "message": "You do not have permission to access this resource",
   "statusCode": 403,
   "requestId": "...",
   "timestamp": "..."
   }
