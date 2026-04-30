# 🚀 Team Task Manager

A simple full-stack app to **login, create tasks, and view tasks**.

---



---

## 📦 Features

* Login user
* Create task
* View tasks
* JWT authentication

---

## 🛠️ Tech Stack

* Frontend: React (Vite)
* Backend: Node.js, Express
* Database: MongoDB
* Deployment: Railway

---

## ⚙️ Setup

### 1. Clone repo

```
git clone <https://github.com/AlokJaiswal2/team-task-manager>
cd team-task-manager
```

### 2. Backend

```
cd server
npm install
```

Create `.env`:

```
MONGO_URI=your_mongodb_url
JWT_SECRET=secret123
```

Run:

```
npm start
```

---

### 3. Frontend

```
cd client
npm install
npm run dev
```

---

## 🔐 API

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Tasks

* POST `/api/tasks` (Auth required)
* GET `/api/tasks` (Auth required)

---


## 👨‍💻 Author

Alok Kumar
