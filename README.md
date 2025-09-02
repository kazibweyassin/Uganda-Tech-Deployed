
# Uganda Tech Deployed - Frontend

This is the **frontend application** for *Uganda Tech Deployed*.
It is built with **React (Vite)** and connects to the backend API to display project data.

---

## 📌 Features

* Fetches project data from the backend API
* Displays a list of projects with title & description
* Simple, modular, and easy to extend
* Styled with Tailwind CSS (optional)

---

## 🛠 Tech Stack

* **React 18**
* **Vite** (for fast development build)
* **Axios** (for API requests)
* **Tailwind CSS** (styling)

---

## 📂 Project Structure

```
frontend/
│── src/
│   ├── components/
│   │   └── ProjectList.jsx   # Displays list of projects
│   ├── App.jsx               # Main app entry
│   ├── main.jsx              # ReactDOM render
│   └── index.css             # Styling (Tailwind or custom)
│── package.json
│── vite.config.js
│── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/uganda-tech-deployed.git
cd uganda-tech-deployed/frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

Your app should now be running on:
👉 `http://localhost:5173/`

---

## 🔗 API Connection

The frontend fetches data from the backend API:

```javascript
// Example inside ProjectList.jsx
useEffect(() => {
  axios.get("http://localhost:5000/api/projects")
    .then(res => setProjects(res.data))
    .catch(err => console.error(err));
}, []);
```

Make sure your **backend server** is running on `http://localhost:5000/`.

---

## 🛠 Build for Production

```bash
npm run build
```

---

## 📌 Next Steps

* Add routing (React Router) for multiple pages
* Add authentication (login/signup with backend API)
* Improve UI with Tailwind/Material UI

---
