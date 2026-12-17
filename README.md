
# 🎬 CineList

**A Full-Stack Movie Discovery & Personal Watchlist Application**

CineList is a full-stack web application that allows users to discover movies, explore trending and popular titles, search for movies, and manage their personal watchlists.

Built with React, Node.js, Express, and MongoDB, CineList provides secure user authentication and a personalized movie-tracking experience.

---

## 🌐 Live Demo

**CineList is live!**

- **Live Application:** https://cine-list-one.vercel.app/
- **Backend API:** https://cinelist-backend-d0in.onrender.com/

---

## ✨ Features

### 🎥 Movie Discovery
- Explore trending and popular movies.
- Search movies by title.
- Browse movies by genre.
- View movie information and artwork.
- Integrated with the Trakt API.
- Movie artwork powered by Fanart API.

### 👤 User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Persistent login sessions.
- Protected routes for authenticated users.

### 📚 Personal Watchlist
- Add movies to your watchlist.
- Remove movies from your watchlist.
- Mark movies as watched or unwatched.
- Save watchlist data in MongoDB.
- Access your watchlist across sessions.

### ⚡ Additional Features
- React Context API for authentication state management.
- RESTful API architecture.
- Backend response caching.
- Responsive user interface.
- Loading and error handling.

---

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- React Router
- JavaScript (ES6+)
- CSS3
- Axios / Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Zod
- dotenv

### External APIs
- Trakt API – Movie data and discovery.
- Fanart API – Movie artwork.

### Development Tools
- Git & GitHub
- VS Code
- npm
- Postman

### Deployment
- Vercel – Frontend hosting.
- Render – Backend hosting.

---

## 📁 Project Structure

```text
CineList/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run CineList locally.

### 1. Clone the Repository

```bash
git clone https://github.com/NiteenDigarse/CineList.git

cd CineList
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory.

Add the following environment variables:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

TRAKT_CLIENT_ID=your_trakt_client_id

FANART_API_KEY=your_fanart_api_key
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| TRAKT_CLIENT_ID | Trakt API client ID |
| FANART_API_KEY | Fanart API key |
| VITE_API_BASE_URL | Backend API base URL for frontend |

**Important:** Never commit actual `.env` files, API keys, database credentials, or JWT secrets to GitHub.

---

## 🔗 API Endpoints

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/me` | Get authenticated user |

### Movies

| Method | Endpoint | Description |
|---|---|---|
| GET | `/movies/trending` | Get trending movies |
| GET | `/movies/popular` | Get popular movies |
| GET | `/movies/search` | Search movies |
| GET | `/movies/genre/:genre` | Get movies by genre |
| GET | `/movies/:id` | Get movie details |

### Watchlist

| Method | Endpoint | Description |
|---|---|---|
| GET | `/watchlist` | Get user's watchlist |
| POST | `/watchlist` | Add movie to watchlist |
| DELETE | `/watchlist/:movieId` | Remove movie |
| PATCH | `/watchlist/:movieId/watched` | Toggle watched status |

Protected endpoints require a valid JWT access token.

---

## 🧠 Key Concepts Implemented

This project demonstrates practical implementation of:

- Full-stack application architecture.
- REST API development.
- React component-based architecture.
- React Context API and authentication state management.
- JWT authentication and authorization.
- Password hashing and validation.
- MongoDB schema design.
- Middleware-based route protection.
- External API integration and caching.
- Frontend-backend communication.
- Environment-based configuration.
- Deployment of frontend and backend applications.

---

## 📸 Screenshots

Application screenshots will be added here.

---

## 🔮 Future Improvements

- Implement advanced movie filtering and sorting.
- Improve movie recommendation features.
- Add pagination and infinite scrolling.
- Enhance the user profile experience.
- Add movie ratings and reviews.

---

## 👨‍💻 Author

**Niteen Digarse**

- GitHub: [@NiteenDigarse](https://github.com/NiteenDigarse)
- LinkedIn: [Niteen Digarse](https://www.linkedin.com/in/niteen-digarse-86810623b/)
- Portfolio: [C++ Systems Engineer Portfolio](https://cpp-systems-engineer-portfolio.vercel.app/)

---

## 📄 License

This project is currently developed as a personal learning and portfolio project.

---

**Built with ❤️ using React, Node.js, Express, and MongoDB.**
