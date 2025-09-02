

# Uganda-Tech-Deployed (Backend)

This is the **backend server** for the Uganda-Tech-Deployed project.  
It is built with **Node.js + Express**, and stores data in a local `data.json` file (no external database required).

---

## 🚀 Features
- REST API with **Express.js**
- JSON-based local storage (`data.json`)
- Basic CRUD operations (Create, Read, Update, Delete)
- CORS enabled for frontend integration
- Lightweight and extendable structure

---

## 📂 Project Structure
```

backend/
│── index.js       # Main server file
│── data.json      # Local JSON database
│── package.json   # Dependencies & scripts
│── README.md      # Documentation

````

---

## ⚙️ Setup & Installation

1. Clone the repository or create the project folder:
   ```bash
   git clone <repo-url>
   cd backend
````

2. Initialize Node.js and install dependencies:

   ```bash
   npm init -y
   npm install express cors fs
   ```

3. Create a `data.json` file:

   ```json
   {
     "projects": []
   }
   ```

4. Start the backend server:

   ```bash
   node index.js
   ```

5. The server will run by default at:

   ```
   http://localhost:5000
   ```

---

## 🌍 API Endpoints

### 1. Get all projects

```http
GET /projects
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "My First Project",
    "status": "active"
  }
]
```

---

### 2. Add a project

```http
POST /projects
Content-Type: application/json

{
  "id": 2,
  "name": "Uganda Job Board",
  "status": "in-progress"
}
```

**Response:**

```json
{
  "message": "Project added successfully!"
}
```

---

### 3. Update a project

```http
PUT /projects/:id
Content-Type: application/json

{
  "name": "Updated Project",
  "status": "completed"
}
```

**Response:**

```json
{
  "message": "Project updated successfully!"
}
```

---

### 4. Delete a project

```http
DELETE /projects/:id
```

**Response:**

```json
{
  "message": "Project deleted successfully!"
}
```

---

## 🔮 Next Steps

* Add authentication (JWT / API key)
* Deploy backend to **Render / Railway / Vercel**
* Connect to a production-ready database (MongoDB, PostgreSQL, or MySQL)

---

👨‍💻 Author: **Kazibwe Yassin**

```