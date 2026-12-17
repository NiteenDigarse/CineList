
# CineList – Deployment Guide

This document explains how to deploy the CineList full-stack application using Vercel for the frontend and Render for the backend.

---

## 1. Deployment Architecture

CineList uses a separate frontend and backend deployment architecture.

| Component | Platform | Technology |
|---|---|---|
| Frontend | Vercel | React + Vite |
| Backend | Render | Node.js + Express |
| Database | MongoDB Atlas | MongoDB |
| Movie Data | Trakt API | External API |
| Movie Artwork | Fanart API | External API |

### Live Application

- **Frontend:** https://cine-list-one.vercel.app/
- **Backend:** https://cinelist-backend-d0in.onrender.com/

---

## 2. Backend Deployment – Render

The backend is deployed as a Node.js Web Service on Render.

### Configuration

| Setting | Value |
|---|---|
| Repository | NiteenDigarse/CineList |
| Branch | main |
| Root Directory | backend |
| Runtime | Node |
| Build Command | npm install |
| Start Command | npm start |

### Environment Variables

Configure the following variables in the Render dashboard.

| Variable | Description |
|---|---|
| PORT | Server port (provided by Render) |
| MONGODB_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret used for JWT authentication |
| TRAKT_CLIENT_ID | Trakt API client ID |
| FANART_API_KEY | Fanart API key |

**Security Note:** Environment variables and API credentials must be configured through the hosting platform. Never commit actual secrets to GitHub.

### Backend Deployment Steps

1. Connect the GitHub repository to Render.
2. Select the `backend` root directory.
3. Configure the build and start commands.
4. Add the required environment variables.
5. Select the Free instance if using the free tier.
6. Deploy the web service.
7. Verify that the deployment completes successfully.

---

## 3. Frontend Deployment – Vercel

The frontend is deployed on Vercel using Vite.

### Configuration

| Setting | Value |
|---|---|
| Repository | NiteenDigarse/CineList |
| Branch | main |
| Root Directory | frontend |
| Framework Preset | Vite |
| Build Command | npm run build |
| Output Directory | dist |
| Install Command | npm install |

### Environment Variable

Configure this variable in Vercel:

```env
VITE_API_BASE_URL=https://cinelist-backend-d0in.onrender.com/api
```

This variable tells the frontend where to send API requests.

### Frontend Deployment Steps

1. Import the CineList GitHub repository into Vercel.
2. Set the root directory to `frontend`.
3. Select Vite as the framework preset.
4. Configure the build and output settings.
5. Add the `VITE_API_BASE_URL` environment variable.
6. Deploy the project.
7. Verify the deployed frontend in the browser.

---

## 4. Database Configuration

CineList uses MongoDB with Mongoose for data persistence.

The MongoDB connection string is stored in the backend environment variable:

```env
MONGODB_URI=your_mongodb_connection_string
```

The database stores:

- User account information.
- Hashed passwords.
- Personal watchlist data.
- Watched and unwatched movie status.

---

## 5. External API Configuration

CineList integrates two external services.

### Trakt API

Used for:
- Trending movies.
- Popular movies.
- Movie search.
- Genre-based discovery.
- Movie details.

Configuration:

```env
TRAKT_CLIENT_ID=your_trakt_client_id
```

### Fanart API

Used for retrieving movie posters and artwork.

Configuration:

```env
FANART_API_KEY=your_fanart_api_key
```

---

## 6. Deployment Verification

After deployment, verify the following:

- Frontend loads successfully.
- Backend API responds correctly.
- Trending and popular movies load.
- Movie search works.
- User registration works.
- User login works.
- Protected watchlist routes require authentication.
- Movies can be added and removed from the watchlist.
- Watched status can be updated.
- Watchlist data persists after refreshing the page.

---

## 7. Important Deployment Notes

- Keep API keys and database credentials private.
- Never upload `.env` files to GitHub.
- Use `.env.example` to document required environment variables.
- Configure the frontend API URL through Vercel environment variables.
- Redeploy the frontend after changing its environment variables.
- Render Free services may spin down after inactivity, causing slower initial responses.
- Test the complete application after every production deployment.

---

## 8. Deployment Summary

CineList is deployed using a separate frontend and backend architecture.

- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render
- **Database:** MongoDB Atlas
- **Source Code:** GitHub

**Live Application:** https://cine-list-one.vercel.app/

---

**Deployment documentation for CineList.**
