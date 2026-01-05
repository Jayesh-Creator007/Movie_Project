# 🎬 Movie Admin Panel (MERN Stack)

A full-stack Movie Management Admin Panel built using **React**, **Node.js**, **Express**, and **MongoDB**.
This project demonstrates complete CRUD functionality with image upload, modern UI, confirmation dialogs, and a clean MVC-based backend architecture.

---

## 🖼️ Frontend UI

### 1️⃣ Movie Form Page (Add / Update)
![Movie Form Page](./img/image1.png)

This page is used to **add new movies and update existing movies**.
It includes inputs for movie title, category, description, and image upload.
The same form dynamically works for both **Add** and **Update** based on the route.

---

### 2️⃣ Movie Card UI Page
![Movie Card UI](./img/image2.png)

This page displays all movies in a **responsive card-based layout**.
Each card shows movie image, title, category, and description with hover effects.

---

### 3️⃣ Update Confirmation Popup
![Update Alert](./img/image3.png)

SweetAlert2 confirmation dialog before update.

---

### 4️⃣ Delete Confirmation Popup
![Delete Alert](./img/image4.png)

SweetAlert2 confirmation dialog before delete.

---

## 🔗 Frontend UI Integration

```bash
npm install react react-dom react-router-dom axios sweetalert2 react-toastify
```

---

## ⚙️ Backend

### 🧩 Backend Architecture (MVC Pattern)

The backend of this project is developed using **Node.js**, **Express**, and **MongoDB**, following the **MVC (Model–View–Controller)** architecture.

- **Model**
  - Implemented using **Mongoose Schema**
  - Defines the structure of movie data (title, category, description, image, timestamps)
  - Handles validation and database interaction

- **Controller**
  - Contains all business logic
  - Handles CRUD operations:
    - Add movie
    - Fetch all movies
    - Fetch movie by ID
    - Update movie
    - Delete movie
  - Acts as a bridge between routes and models

- **Routes**
  - Defines REST API endpoints
  - Connects HTTP requests to controller methods
  - Keeps routing logic clean and maintainable

This MVC structure ensures **scalability, readability, and separation of concerns**.

---

### 📦 Backend NPM & Setup

#### Required Backend Packages

```bash
npm install express mongoose multer cors dotenv nodemon

---

> ⚠️ **Note:** AI assistance was used **only for UI design suggestions and styling improvements**.
> All core application logic, backend architecture, and integrations were implemented manually.
