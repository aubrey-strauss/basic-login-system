# Basic Login System

A simple Express API for Innovate Inc. that lets users register and log in. Passwords are hashed with bcrypt, and a successful login returns a JWT.

## Tech

Node.js, Express, MongoDB Atlas, Mongoose, bcrypt, jsonwebtoken, dotenv

## Setup

1. `npm install`
2. Create a `.env` file in the project folder:
   ```
   MONGO_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=any-long-random-string
   PORT=3001
   ```
3. `npm run dev`

## Routes

| Method | URL                   | Body                            | Success                        | Errors                                                   |
| ------ | --------------------- | ------------------------------- | ------------------------------ | -------------------------------------------------------- |
| POST   | `/api/users/register` | `username`, `email`, `password` | `201` + new user (no password) | `400` if the email is already used or a field is invalid |
| POST   | `/api/users/login`    | `email`, `password`             | `200` + `token` + user         | `400` "Incorrect email or password."                     |

## What I learned

- How a Mongoose pre-save hook hashes a password before it's stored
- How to check a password with `bcrypt.compare` without ever decoding the hash
- How to sign a JWT with only non-sensitive data
- Why login errors use one generic message
