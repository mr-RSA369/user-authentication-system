# User Authentication System - Frontend

## Overview

This project is the frontend application for the User Authentication System built using **Vue 3** and **Vite**.

It consumes the Laravel REST APIs and authenticates users using JWT tokens stored in Session Storage.

---

## Technology Stack

* Vue 3
* Vite
* Vue Router
* Axios
* Tailwind CSS

---

## Features

* Responsive Login Page
* Responsive Registration Page
* Dashboard
* JWT Authentication
* Session Storage Authentication
* Protected Routes
* Automatic Redirects
* Logout
* API Error Handling
* Client-side Validation

---

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
```

Switch to the frontend branch.

```bash
git checkout frontend
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure API URL

Update the API base URL inside:

```
src/services/api.js
```

Example:

```javascript
baseURL: "http://127.0.0.1:8000/api"
```

---

### 4. Start Development Server

```bash
npm run dev
```

Application URL:

```
http://localhost:5173
```

---

## Authentication Flow

1. Register a new user.
2. Login using registered credentials.
3. JWT token is stored in Session Storage.
4. Authenticated users are redirected to the Dashboard.
5. Protected routes require a valid JWT token.
6. Logout clears Session Storage and redirects to Login.

---

## Folder Structure

```
src/
├── components/
├── layouts/
├── router/
├── services/
├── utils/
├── views/
├── App.vue
└── main.js
```

---

## Project Pages

* Login
* Register
* Dashboard

---

## Author

Samar Abbas
