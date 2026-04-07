# 🔐 BizzUp Authentication System

A complete, production-grade **User Authentication System** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). Features manual email/password signup & login, Google OAuth 2.0, JWT-based session management, and a protected dashboard.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)

---

## 📸 Screenshots

| Signup Page | Login Page | Dashboard |
|:-----------:|:----------:|:---------:|
| ![Signup](screenshots/signup.png) | ![Login](screenshots/login.png) | ![Dashboard](screenshots/dashboard.png) |

---

## 🚀 Tech Stack

### Backend
| Technology | Purpose |
|:-----------|:--------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB + Mongoose** | Database & ODM |
| **bcryptjs** | Password hashing (salt rounds: 12) |
| **jsonwebtoken** | JWT token generation & verification |
| **Passport.js** | Google OAuth 2.0 strategy |
| **express-validator** | Server-side input validation |
| **express-session** | Session management for OAuth flow |
| **cors** | Cross-Origin Resource Sharing |
| **dotenv** | Environment variable management |

### Frontend
| Technology | Purpose |
|:-----------|:--------|
| **React 18** | UI library |
| **Vite** | Build tool & dev server |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP client |
| **Tailwind CSS v4** | Utility-first styling |
| **Context API** | Global auth state management |

---

## 📁 Project Structure

```
Authentication-task/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── passport.js        # Google OAuth strategy
│   ├── controllers/
│   │   └── authController.js  # Signup, login, getMe, logout
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification middleware
│   ├── models/
│   │   └── User.js            # Mongoose User model
│   ├── routes/
│   │   └── auth.js            # API route definitions
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Express server entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PasswordInput.jsx   # Reusable password field
│   │   │   └── ProtectedRoute.jsx  # Route guard component
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Auth state management
│   │   ├── pages/
│   │   │   ├── AuthCallback.jsx    # Google OAuth callback handler
│   │   │   ├── Dashboard.jsx       # Protected user dashboard
│   │   │   ├── Login.jsx           # Login page
│   │   │   └── Signup.jsx          # Signup page
│   │   ├── App.jsx                 # Root component with routes
│   │   ├── index.css               # Global styles + Tailwind
│   │   └── main.jsx                # React entry point
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Route | Description | Auth |
|:-------|:------|:------------|:-----|
| `POST` | `/api/auth/signup` | Register new user (name, email, password) | ❌ |
| `POST` | `/api/auth/login` | Login with email & password | ❌ |
| `GET` | `/api/auth/google` | Initiate Google OAuth 2.0 flow | ❌ |
| `GET` | `/api/auth/google/callback` | Google OAuth callback handler | ❌ |
| `GET` | `/api/auth/me` | Get logged-in user info | ✅ Bearer |
| `POST` | `/api/auth/logout` | Clear session / logout | ❌ |

### Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Descriptive message",
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "...",
      "name": "...",
      "email": "...",
      "profilePicture": "...",
      "googleId": "...",
      "createdAt": "..."
    }
  }
}
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|:---------|:------------|:--------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/bizzup-auth` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_super_secret_jwt_key_here` |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | `123456789.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | `GOCSPX-xxxxxxxxxxxxx` |
| `SESSION_SECRET` | Express session secret | `your_session_secret_here` |
| `CLIENT_URL` | Frontend URL (for CORS & redirects) | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|:---------|:------------|:--------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID | `123456789.apps.googleusercontent.com` |

---

## 🛠️ Local Setup Instructions

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas) cloud)
- **Google Cloud Console** account (for OAuth — see setup below)

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/bizzup-auth.git
cd bizzup-auth
```

### Step 2: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy from template)
cp .env.example .env

# Edit .env with your actual values
# (See Environment Variables section above)
```

### Step 3: Setup Frontend

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Create .env file (copy from template)
cp .env.example .env

# Edit .env with your actual values
```

### Step 4: Run the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

### Step 5: Open in Browser

Navigate to `http://localhost:5173` — you'll see the Login page.

---

## 🔑 Google OAuth 2.0 Setup

Follow these steps to configure Google OAuth credentials:

### 1. Go to Google Cloud Console

Visit [console.cloud.google.com](https://console.cloud.google.com/)

### 2. Create a New Project

- Click **"Select a project"** → **"New Project"**
- Name it **"BizzUp Auth"** → Click **"Create"**

### 3. Configure OAuth Consent Screen

- Go to **APIs & Services** → **OAuth consent screen**
- Choose **"External"** user type → Click **"Create"**
- Fill in:
  - **App name**: BizzUp Auth
  - **User support email**: your email
  - **Developer contact**: your email
- Click **"Save and Continue"**
- **Scopes**: Add `email` and `profile` → Save
- **Test users**: Add your email → Save

### 4. Create OAuth Credentials

- Go to **APIs & Services** → **Credentials**
- Click **"+ Create Credentials"** → **"OAuth client ID"**
- Select **"Web application"**
- **Name**: BizzUp Auth Web Client
- **Authorized JavaScript Origins**:
  - `http://localhost:5173` (dev frontend)
  - `http://localhost:5000` (dev backend)
- **Authorized Redirect URIs**:
  - `http://localhost:5000/api/auth/google/callback`
- Click **"Create"**

### 5. Copy Credentials

- Copy the **Client ID** → paste in both `backend/.env` and `frontend/.env`
- Copy the **Client Secret** → paste in `backend/.env`

> **⚠️ For Production**: Add your production URLs (e.g., Vercel frontend URL, Render backend URL) to the Authorized Origins and Redirect URIs.

---

## 🌐 Deployment

### Frontend → Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repository
3. Set **Root Directory** to `frontend`
4. Set **Build Command**: `npm run build`
5. Set **Output Directory**: `dist`
6. Add environment variables:
   - `VITE_API_URL` = Your Render backend URL (e.g., `https://bizzup-auth-api.onrender.com`)
   - `VITE_GOOGLE_CLIENT_ID` = Your Google Client ID
7. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com) → Create a **Web Service**
2. Connect your GitHub repository
3. Set **Root Directory** to `backend`
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. Set **Environment**: Node
7. Add all environment variables from `backend/.env`:
   - `PORT` = `5000`
   - `NODE_ENV` = `production`
   - `MONGO_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = Your JWT secret
   - `GOOGLE_CLIENT_ID` = Your Google Client ID
   - `GOOGLE_CLIENT_SECRET` = Your Google Client Secret
   - `SESSION_SECRET` = Your session secret
   - `CLIENT_URL` = Your Vercel frontend URL (e.g., `https://bizzup-auth.vercel.app`)
8. Deploy!

> **🔑 Don't forget** to update Google Cloud Console with your production URLs in Authorized Origins and Redirect URIs.

---

## ✨ Features

- ✅ Manual Signup with name, email, password
- ✅ Manual Login with email & password
- ✅ Google OAuth 2.0 (real integration, not simulated)
- ✅ JWT-based authentication (7-day expiry)
- ✅ Password hashing with bcrypt (salt rounds: 12)
- ✅ Protected routes (frontend + backend)
- ✅ Password strength indicator (Weak / Medium / Strong)
- ✅ Show/hide password toggle
- ✅ Real-time form validation
- ✅ Remember me (saves email to localStorage)
- ✅ Responsive, modern dark UI with glassmorphism
- ✅ Profile avatar (Google picture or initials fallback)
- ✅ Account type display (Manual / Google)
- ✅ Session restoration on page refresh
- ✅ Server-side validation (empty fields, email format, password length)
- ✅ Proper error handling with descriptive messages

---

## 🔒 Security Practices

- **Never** store plain text passwords — bcrypt with 12 salt rounds
- **Never** hardcode secrets — all sensitive values in `.env` files
- **JWT** in `localStorage` with 7-day expiry
- **CORS** configured to allow only the frontend origin
- **Protected API routes** verified with JWT middleware
- **Input validation** on both client and server side
- **Password minimum** 6 characters enforced

---

## 📝 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
