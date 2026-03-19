# EventHub Backend API

EventHub is a backend API service built with Node.js, Express, TypeScript, and MongoDB. It provides a robust and scalable foundation for event management applications.

## Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)

## Features
- **Express & TypeScript**: Strongly typed backend development.
- **MongoDB & Mongoose**: Flexible and scalable database solutions.
- **Authentication**: JWT-based secure authentication.
- **Security**: Configured with Helmet and CORS.
- **API Documentation**: Automated Swagger UI integration.

## Prerequisites
Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16.x or later)
- [MongoDB](https://www.mongodb.com/) (running locally or a MongoDB Atlas URI)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd EventHub
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory by copying the provided example:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your actual database connection string and secret keys.

## Running the Application

### Development Mode
To run the server in development mode with hot-reloading (using Nodemon):
```bash
npm run dev
```
The server will start on `http://localhost:5000` (or the port specified in your `.env`).

### Production Mode
To build the TypeScript files and run the compiled output:
```bash
npm run build
npm start
```

## API Documentation

This project uses **Swagger UI** for interactive API documentation. 

Once the server is running, you can access the Swagger UI by navigating to:

👉 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)** 

*(Note: Replace `5000` with your configured `PORT` if different.)*

Here you can view all available endpoints, required parameters, and test API responses directly from your browser.

## Environment Variables

The application requires specific environment variables to function correctly. A complete list can be found in the `.env.example` file. Key variables include:

- `PORT`: The port the server runs on.
- `NODE_ENV`: Set to `development` or `production`.
- `MONGODB_URI`: Your MongoDB connection string.
- `JWT_SECRET`: Secret key for signing JSON Web Tokens.
- `JWT_EXPIRES_IN`: Token expiration duration.
