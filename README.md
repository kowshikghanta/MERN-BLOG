# MERN Stack RESTful Blog Application ✍️

A clean, beautiful, and fully functional **MERN Stack** (MongoDB, Express, React, Node.js) blog application. This codebase is fully optimized for quick assessment demonstration and features complete RESTful API routes on the backend paired with an interactive modern React dashboard on the frontend.

---

## 🚀 Key Features

* **Complete RESTful Endpoints**: Built with Express and Mongoose mapping all standard CRUD operations.
* **Mongoose Schema & Models**: Fully structured schemas with robust MongoDB integration.
* **Premium React Dashboard**: Responsive glassmorphic UI built with Vite and pure Vanilla CSS featuring HSL palettes, smooth micro-animations, loading indicators, and instant toast notifications.
* **Automated Proxy Handling**: Avoids CORS issues by utilizing Vite's internal development proxy.

---

## 🛠️ Project Structure

```
Task 1/
├── backend/
│   ├── config/db.js          # MongoDB database connection
│   ├── models/Post.js        # Mongoose blog post schema
│   ├── routes/postRoutes.js  # RESTful routes mapped to database operations
│   ├── .env                  # Port & database connections string
│   ├── server.js             # Main server execution script
│   └── package.json          # Express server dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Main React component with state-driven CRUD
│   │   ├── index.css         # Custom premium CSS styling (dark mode, grids, animations)
│   │   └── main.jsx          # Bootstrap wrapper
│   ├── index.html            # Main HTML document with custom Google Fonts
│   ├── vite.config.js        # Vite configurations (includes local API Proxy)
│   └── package.json          # React application dependencies
└── README.md                 # Project execution manual
```

---

## ⚙️ Setup & Installation Instructions

Ensure you have [Node.js](https://nodejs.org/) installed and [MongoDB](https://www.mongodb.com/) running locally (port `27017`).

### 1. Start the Backend API

1. Navigate to the backend folder in your terminal:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Start the backend development server (runs on `http://localhost:5000` via nodemon):
   ```bash
   npm run dev
   ```

*(Your terminal will log `MongoDB Connected: 127.0.0.1` upon successful connection).*

### 2. Start the Frontend React Client

1. Open a new terminal window and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the client dependencies:
   ```bash
   npm install
   ```
3. Boot up the Vite local server (runs on `http://localhost:5173`):
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to **`http://localhost:5173`** to test the full application!

---

## 📡 RESTful API Documentation

The backend service mounts the blog route under `/api/posts`.

| HTTP Method | Endpoint | Action | Request Body (JSON) | Response (JSON) |
|---|---|---|---|---|
| **GET** | `/api/posts` | Retrieve all blog posts (sorted newest first) | *None* | Array of all blog post objects |
| **GET** | `/api/posts/:id` | Retrieve a single post by MongoDB ID | *None* | Found post object or `404` error |
| **POST** | `/api/posts` | Create a new blog post | `{ title, content, author, tags[] }` | Saved post object with `_id` and timestamps |
| **PUT** | `/api/posts/:id` | Update an existing post by ID | `{ title, content, author, tags[] }` (any field optional) | Updated post object |
| **DELETE** | `/api/posts/:id` | Delete a post by ID | *None* | Confirmation message |

---

## 🧪 Quick Test Scenarios for Evaluators

1. **Verify Default State**: Opening the dashboard with a clean database shows an elegant, custom-illustrated "No Blog Posts Yet" panel.
2. **Create a Post (POST)**: Fill out Title, Author, Tags, and Content in the sidebar and hit "Publish". A beautiful floating green toast confirms creation, and the post instantly cascades into the main feed with custom tag pills.
3. **Validation Test**: Leave fields blank and hit Publish to verify robust field validation with helpful error notification.
4. **Edit a Post (PUT)**: Click the edit icon on any post card. The sidebar dynamically populates with the post's current data. Tweak any values and click "Save Changes" to watch the card update in real-time.
5. **Delete a Post (DELETE)**: Press the trash icon on a post card, confirm the prompt, and witness the card vanish from the list immediately.
