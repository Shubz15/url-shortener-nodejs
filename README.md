# URL Shortener with JWT Authentication

A URL Shortener web application built using **Node.js, Express.js, MongoDB, EJS, and JWT Authentication**. The application allows users to register, securely log in, generate short URLs, track click analytics, and manage their URLs through a user-friendly dashboard.

---

## Overview

This project demonstrates a complete backend web application with user authentication, URL shortening, analytics tracking, and secure access control. It implements **JSON Web Token (JWT)** based authentication to protect user-specific resources and follows RESTful development practices using Node.js and Express.js.

---

## Features

- User Registration
- Secure User Login using JWT Authentication
- Protected Routes with JWT Middleware
- Generate Short URLs
- Redirect to Original URLs
- Track Click Counts
- View URL Analytics
- Delete URLs
- User-specific URL Management
- Server-side Rendering using EJS
- MongoDB Database Integration

---

## Technologies Used

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Frontend

- EJS
- HTML
- CSS

### Authentication

- JSON Web Token (JWT)
- Cookie Parser

---

## Project Structure

```text
URL_Short/
│
├── controllers/
├── middlewares/
├── models/
├── routes/
├── service/
├── views/
│
├── connect.js
├── index.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Shubz15/url-shortener-nodejs.git
cd url-shortener-nodejs
```

---

### Install Dependencies

```bash
npm install
```

---

### Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=8001
```

---

### Start MongoDB

Make sure MongoDB is running locally.

```bash
mongod
```

---

### Run the Application

```bash
npm start
```

or

```bash
nodemon index.js
```

---

## How It Works

1. User registers a new account.
2. User logs in using valid credentials.
3. A JWT token is generated after successful authentication.
4. Protected routes verify the JWT before granting access.
5. User submits a long URL.
6. The application generates a unique short URL.
7. URL information is stored in MongoDB.
8. Visiting the short URL redirects users to the original website.
9. Every visit is recorded for analytics.
10. Users can view analytics and manage only their own URLs.

---

## Example

### Original URL

```text
https://www.google.com
```

### Generated Short URL

```text
http://localhost:8001/url/abc123
```

---

## Future Enhancements

- QR Code Generation
- URL Expiration
- Custom Short URLs
- Password Reset
- Email Verification
- Advanced Analytics Dashboard
- Rate Limiting
- API Documentation using Swagger

---

## Author

**Shubham**

GitHub: https://github.com/Shubz15

---

## License

This project is intended for educational and learning purposes.
