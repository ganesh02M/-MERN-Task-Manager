# ✅ TaskFlow - MERN Stack Task Manager

A full-featured Task Management Web Application built with the MERN stack.

## 🚀 Features

- **Authentication** — Register & Login with JWT (7-day token)
- **Task CRUD** — Create, Read, Update, Delete tasks
- **Toggle Status** — Mark tasks as Pending / Completed
- **Priority Levels** — High, Medium, Low with color coding
- **🔍 Search** — Real-time search by title or description (Bonus)
- **🔽 Filters** — Filter by status and priority (Bonus)
- **📄 Pagination** — 8 tasks per page (Bonus)
- **Responsive UI** — Works on mobile and desktop

---

## 🛠️ Tech Stack

| Layer     | Technology                       |
|-----------|----------------------------------|
| Frontend  | React.js, React Router v6, Axios |
| Backend   | Node.js, Express.js              |
| Database  | MongoDB, Mongoose                |
| Auth      | JWT, bcryptjs                    |
| UI/Toast  | react-hot-toast                  |

---

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/index.js
    │   ├── context/AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js
    │   ├── components/
    │   │   ├── TaskCard.js
    │   │   ├── TaskModal.js
    │   │   └── PrivateRoute.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

Start backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

App runs at: `http://localhost:3000`

---

## 🌐 API Endpoints

### Auth Routes
| Method | Endpoint             | Description         | Auth |
|--------|----------------------|---------------------|------|
| POST   | /api/auth/register   | Register user       | ❌   |
| POST   | /api/auth/login      | Login user          | ❌   |
| GET    | /api/auth/me         | Get current user    | ✅   |

### Task Routes
| Method | Endpoint                  | Description            | Auth |
|--------|---------------------------|------------------------|------|
| GET    | /api/tasks                | Get all tasks (+ filters, pagination) | ✅ |
| POST   | /api/tasks                | Create task            | ✅   |
| PUT    | /api/tasks/:id            | Update task            | ✅   |
| PATCH  | /api/tasks/:id/toggle     | Toggle status          | ✅   |
| DELETE | /api/tasks/:id            | Delete task            | ✅   |

### Query Params for GET /api/tasks
- `search` — search in title/description
- `status` — `pending` | `completed` | `all`
- `priority` — `high` | `medium` | `low` | `all`
- `page` — page number (default: 1)
- `limit` — tasks per page (default: 8)

---

## 🗄️ Database Schema

### User
```js
{
  name: String,
  email: String (unique),
  password: String (hashed),
  timestamps: true
}
```

### Task
```js
{
  title: String,
  description: String,
  status: "pending" | "completed",
  priority: "low" | "medium" | "high",
  userId: ObjectId (ref: User),
  timestamps: true
}
```

---

## 🌍 Deployment (Bonus)

**Backend** → [Render](https://render.com) or [Railway](https://railway.app)  
**Frontend** → [Vercel](https://vercel.com) or [Netlify](https://netlify.com)  
**Database** → [MongoDB Atlas](https://www.mongodb.com/atlas)

Update `MONGO_URI` and `JWT_SECRET` in production environment variables.  
Update `baseURL` in `frontend/src/api/index.js` to your deployed backend URL.

---

## 👨‍💻 Author

**Ganesh Kumar**  
GitHub: [github.com/ganesh02M](https://github.com/ganesh02M)
