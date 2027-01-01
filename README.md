<div align="center">

# Node JWT Lab Practical

A RESTful user authentication and management API built with **Node.js**, **Express**, **MongoDB Atlas**, and **JSON Web Tokens (JWT)**.

[![Node.js](https://img.shields.io/badge/Node.js-ES_Modules-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB_Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

</div>

---

## Overview

**Node JWT Lab Practical** is a backend API project that demonstrates user registration, login, token-based authentication, protected routes, and user management with MongoDB.

Passwords are hashed with `bcryptjs` before they are saved. After a successful login, the API generates a JWT and stores the token with the user record. Protected endpoints validate the token through authentication middleware.

## Features

- Register a new user.
- Retrieve all registered users.
- Log in with email and password.
- Generate and validate JWT access tokens.
- Access the authenticated user's profile.
- Log out by removing the active token.
- Update the authenticated user's name or password.
- Delete the authenticated user's account.
- Store user data and authentication tokens in MongoDB Atlas.
- Handle API errors through centralized error middleware.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express.js 5 | REST API and routing |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JSON Web Token (`jsonwebtoken`) | Authentication token generation and verification |
| `bcryptjs` | Password hashing and comparison |
| `dotenv` | Environment variable management |
| Nodemon | Automatic server restart during development |

## Project Structure

```text
Node-JWT-LAB-practical/
├── config/
│   └── db.js                 # MongoDB connection
├── controller/
│   └── user.controller.js    # User API controller functions
├── middleware/
│   ├── auth.js               # JWT authentication middleware
│   └── httpError.js          # Custom HTTP error class
├── model/
│   └── userModel.js          # User schema, password hashing and JWT methods
├── routes/
│   └── userRoutes.js         # User API routes
├── screenshots/             # Postman and MongoDB Atlas screenshots
├── .env                      # Local environment variables (not committed)
├── .gitignore
├── package.json
├── package-lock.json
├── server.js                 # Application entry point
└── README.md
```

## Getting Started

### 1. Prerequisites

Make sure the following are installed or available:

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster, or another MongoDB connection string
- [Postman](https://www.postman.com/) for testing the API

### 2. Clone the repository

```bash
git clone https://github.com/sarvaiyarutik/Node-JWT-LAB-practical.git
cd Node-JWT-LAB-practical
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=1000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
JWT_SECRET=replace_with_a_long_random_secret
```

Replace the MongoDB placeholders with your own Atlas connection details and use a strong, private value for `JWT_SECRET`.

> **Security:** Never commit `.env`, your MongoDB connection string, database password, JWT secret, or live authentication tokens to GitHub. The repository's `.gitignore` already excludes `.env` files.

### 5. Start the server

Development mode (with Nodemon):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

By default, the API runs at:

```text
http://localhost:1000
```

The root endpoint (`GET /`) returns a basic server response.

## API Documentation

**Base URL:** `http://localhost:1000`

All request bodies must use JSON where a body is required. The field names are case-sensitive and use the capitalisation shown below.

### Endpoint Summary

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/user/add` | Not required | Register a user |
| `GET` | `/user/AllUser` | Not required | Get all users |
| `POST` | `/user/Login` | Not required | Log in and receive a JWT |
| `GET` | `/user/authLogin` | Bearer token | Get the authenticated user's profile |
| `GET` | `/user/logOut` | Bearer token | Log out and invalidate the active token |
| `DELETE` | `/user/:id` | Bearer token | Delete the authenticated user's account |
| `PATCH` | `/user/update/:id` | Bearer token | Update the authenticated user's name or password |

### 1. Add User

**Request**

```http
POST /user/add
Content-Type: application/json
```

```json
{
  "Name": "Demo User",
  "Email": "demo@example.com",
  "Password": "Demo@12345",
  "Address": "Ahmedabad, Gujarat",
  "Phone": 9876543210
}
```

The password is hashed before the user record is saved.

### 2. Get All Users

**Request**

```http
GET /user/AllUser
```

Returns the registered users and total user count. The controller excludes the `Password` and `tokens` fields from the response.

### 3. Login

**Request**

```http
POST /user/Login
Content-Type: application/json
```

```json
{
  "Email": "demo@example.com",
  "Password": "Demo@12345"
}
```

On successful login, the response contains the user profile and a JWT token. Use the returned token in the `Authorization` header for protected endpoints.

### 4. Auth Login

**Request**

```http
GET /user/authLogin
Authorization: Bearer <JWT_TOKEN>
```

Validates the JWT and returns the authenticated user's profile without the password or stored token list.

### 5. Logout

**Request**

```http
GET /user/logOut
Authorization: Bearer <JWT_TOKEN>
```

Removes the active token from the authenticated user's stored token list. The same token should no longer pass the authentication middleware after logout.

### 6. Delete User

**Request**

```http
DELETE /user/<id>
Authorization: Bearer <JWT_TOKEN>
```

**Current implementation note:** The route contains an `:id` parameter, but the controller currently deletes `req.user` (the authenticated user) and does not look up the user using the URL ID. Therefore, this endpoint deletes the account associated with the supplied Bearer token.

### 7. Update User

**Request**

```http
PATCH /user/update/<id>
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

Allowed request body fields:

```json
{
  "Name": "Updated Demo User"
}
```

The controller currently updates `req.user` (the authenticated user). Only `Name` and `Password` are accepted as update fields; the URL ID is not used to select another user.

## Postman Screenshots

The following screenshots document the main API operations. Add your actual Postman screenshots to the `screenshots/` directory using these exact filenames; the images will then appear in this README on GitHub.

### 1. Add User

<img width="1917" height="1078" alt="Screenshot 2027-01-01 092205" src="https://github.com/user-attachments/assets/a7dfbd19-5237-493e-8d82-cb76f64b30ef" />


### 2. Get All Users
<img width="1580" height="1017" alt="Screenshot 2027-01-01 092306" src="https://github.com/user-attachments/assets/c645d3e0-2363-42af-a6cb-5d04cea02bb3" />

  
### 3. Delete User

  <img width="1586" height="1020" alt="Screenshot 2027-01-01 093136" src="https://github.com/user-attachments/assets/dd9ed632-63db-44ba-8cc9-e9280720bc4d" />


### 4. Login

<img width="1586" height="1002" alt="Screenshot 2027-01-01 092425" src="https://github.com/user-attachments/assets/a1081a74-0507-451f-9c75-6c9115d71823" />


### 5. Auth Login

<img width="1577" height="965" alt="Screenshot 2027-01-01 092719" src="https://github.com/user-attachments/assets/18b5804a-ddac-417d-ac15-207f625081ae" />


### 6. Logout

<img width="1576" height="982" alt="Screenshot 2027-01-01 092820" src="https://github.com/user-attachments/assets/a4395034-b6d4-40d4-84ef-bdfb152d8823" />


### 7. Update 

<img width="1917" height="1078" alt="Screenshot 2027-01-01 092630" src="https://github.com/user-attachments/assets/b2ac9e10-a6f9-41de-b6f0-67eb0de177e0" />


## MongoDB Atlas Screenshot

Add a screenshot of your MongoDB Atlas database/collection below. Make sure it does not expose credentials or connection strings.

<img width="1917" height="1078" alt="Screenshot 2026-12-30 145913" src="https://github.com/user-attachments/assets/fda1731a-4b7d-4512-9191-eda6bf09a231" />


## Project Video 

https://drive.google.com/file/d/1FdznNf1yLjwY4xmc3BA4AhRxBtKnag5R/view?usp=sharing

## Render URL 

https://node-jwt-lab-practical.onrender.com

## Authentication Flow

```text
Register User
     |
     v
Password hashed with bcryptjs
     |
     v
User saved in MongoDB Atlas
     |
     v
Login with Email and Password
     |
     v
JWT generated and stored with user
     |
     v
Send token as: Authorization: Bearer <token>
     |
     v
Auth middleware verifies JWT and stored token
     |
     +------> Access protected endpoint
     |
     +------> Logout removes the active token
```

## Important Notes

- `GET /user/AllUser` is currently public because the route does not use the authentication middleware.
- `DELETE /user/:id` and `PATCH /user/update/:id` are protected, but their controller functions operate on the authenticated user (`req.user`) rather than the ID in the URL. The route parameter is currently not used by those controller functions.
- Keep credentials and tokens private. Use demo data when capturing screenshots for a public repository.

## Author

**Rutik Sarvaiya**

- GitHub: [@sarvaiyarutik](https://github.com/sarvaiyarutik)
- Repository: [Node-JWT-LAB-practical](https://github.com/sarvaiyarutik/Node-JWT-LAB-practical)

---

<div align="center">

Made as a Node.js JWT authentication practical project.

</div>
