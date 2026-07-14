# User Authentication System - Backend

## Overview

This project is the backend API for a User Authentication System built using **Laravel**, **MySQL**, and **JWT Authentication**.

It provides secure RESTful APIs for user registration, login, authentication, and logout.

---

## Technology Stack

* Laravel
* PHP
* MySQL
* JWT Authentication (`php-open-source-saver/jwt-auth`)
* REST API

---

## Features

* User Registration
* User Login
* JWT Token Authentication
* Protected API Routes
* Authenticated User Endpoint
* Logout
* Password Hashing
* Request Validation
* Consistent JSON Responses
* Error Handling

---

## API Endpoints

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| POST   | `/api/register` | Register a new user       |
| POST   | `/api/login`    | Authenticate user         |
| GET    | `/api/me`       | Get authenticated user    |
| POST   | `/api/logout`   | Logout authenticated user |

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
```

Switch to the backend branch.

```bash
git checkout backend
```

---

### 2. Install Dependencies

```bash
composer install
```

---

### 3. Configure Environment

Copy the environment file.

```bash
cp .env.example .env
```

Update the database credentials inside `.env`.

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=auth_system
DB_USERNAME=root
DB_PASSWORD=
```

---

### 4. Generate Application Key

```bash
php artisan key:generate
```

---

### 5. Generate JWT Secret

```bash
php artisan jwt:secret
```

---

### 6. Run Migrations

```bash
php artisan migrate
```

---

### 7. Start the Server

```bash
php artisan serve
```

The API will be available at:

```
http://127.0.0.1:8000
```

---

## Authentication

All protected endpoints require a JWT token.

Example header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Database

Import the provided SQL file if required.

```
database.sql
```

---

## Project Structure

```
app/
├── Http/
│   └── Controllers/
│       └── Api/
│           └── AuthController.php
│
├── Models/
│   └── User.php
│
routes/
└── api.php
```

---

## API Response Format

### Success

```json
{
    "success": true,
    "message": "...",
    "data": {}
}
```

### Validation Error

```json
{
    "success": false,
    "message": "Validation failed.",
    "errors": {}
}
```

### Authentication Error

```json
{
    "success": false,
    "message": "Invalid email or password."
}
```

---

## Author

Samar Abbas
