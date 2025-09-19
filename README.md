# 📝 Task Manager with AI Suggestions

A full-stack task management application built with **React 19 + Vite (Frontend)**, **Express (Backend)**, **Firebase (Auth + Firestore)**, and **AI integration (Google Gemini)**.  
Includes Docker support for containerized development and deployment.

---

## 🚀 Features

- ✅ **Google Authentication** via Firebase
- ✅ **Task CRUD** (Create, Read, Update, Delete) with Firestore
- ✅ **Real-Time Sync** with Firestore `onSnapshot`
- ✅ **AI Suggestions** (via Google Gemini)
- ✅ **Bootstrap 5 UI** with React components
- ✅ **Toast Notifications** using `react-toastify`
- ✅ **Responsive Design**
- ✅ **Dockerized Frontend & Backend** for easy deployment

---

## 🛠 Tech Stack

| Layer       | Technology |
|------------|-----------|
| **Frontend** | React 19 + Vite, Bootstrap 5, React Router |
| **Backend** | Express.js, Node.js |
| **Database** | Firebase Firestore |
| **Auth** | Firebase Authentication (Google Sign-In) |
| **AI Integration** | Google Gemini API |
| **Containerization** | Docker + Docker Compose |

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/taskmanager-ai.git
cd taskmanager-ai

cd frontend
npm install

cd ../backend
npm install

Create a .env file inside frontend directory

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

Create a .env file inside backend directory

GOOGLE_API_KEY=your_google_gemini_api_key

## Run with Docker
docker compose up -d --build
