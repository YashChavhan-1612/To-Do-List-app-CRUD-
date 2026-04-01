# To-Do-List-app-CRUD-

# 📝 MERN To-Do List Application (Task-3)

## 📌 Project Overview

This project is an upgraded version of the To-Do List Application built using the MERN stack (MongoDB, Express, React, Node.js). In this task, full CRUD functionality has been implemented, allowing users to Create, Read, Update, and Delete tasks.

---

## 🚀 Features

* ➕ Add new tasks
* 📋 View all tasks
* ✏️ Edit existing tasks
* ❌ Delete tasks
* 🎨 Modern and responsive UI using Tailwind CSS

---

## 🛠 Tech Stack

### Frontend:

* React (Vite)
* Tailwind CSS
* Axios

### Backend:

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## 📂 Project Structure

```
task-3/
 ├── frontend/
 └── backend/
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone <your-repo-link>
cd task-3
```

---

### 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=3700
```

Run backend:

```
node server.js
```

---

### 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### ➤ Create Task

* **POST** `/api/add`

```
{
  "text": "New Task"
}
```

---

### ➤ Get Tasks

* **GET** `/api/tasks`

---

### ➤ Update Task

* **PUT** `/api/update/:id`

```
{
  "text": "Updated Task"
}
```

---

### ➤ Delete Task

* **DELETE** `/api/delete/:id`

---

## 🔄 How It Works

1. User enters a task and clicks **Add**
2. React sends a POST request to the backend
3. Backend stores the task in MongoDB
4. React fetches tasks using GET request
5. Tasks are displayed on the UI
6. User can edit or delete tasks
7. Changes are updated in real-time

---

## 🎯 Learning Outcomes

* Understanding full CRUD operations
* Working with REST APIs (GET, POST, PUT, DELETE)
* Managing dynamic UI updates in React
* Integrating MongoDB with Express
* Handling API calls using Axios

---

## 📸 UI Highlights

* Clean and modern card-based design
* Gradient background
* Inline editing feature
* Responsive layout
* Interactive buttons with hover effects

---

## 🔥 Future Improvements

* Add task completion feature (checkbox)
* Add authentication (Login/Register)
* Add due dates and priorities
* Implement notifications/toasts
* Deploy application (Frontend + Backend)

---

## 👨‍💻 Author

Yash Naresh Chavhan

---

## 📧 Submission

This project is submitted as part of the MERN Stack Internship – Task-3.

---
