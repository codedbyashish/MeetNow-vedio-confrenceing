# 🎥 Video Calling App

A full-stack video conferencing application that allows users to create and join meetings with real-time video and audio communication.

## 🚀 Features

- 📹 Real-time video calling
- 🎙️ Audio communication
- 🔐 User authentication with Clerk
- 🤝 Create and join meetings
- 🗄️ Neon PostgreSQL integration
- 📱 Responsive design

## 🛠️ Tech Stack

- Frontend – Vite
- Backend – REST API
- Database – Neon PostgreSQL
- Authentication – Clerk

## ⚙️ Environment Variables

### Backend `.env`

```env
ORIGINS="http://localhost:4568,http://localhost:8000"
DATABASE_URL=your_database_url
PORT=8000

CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
CLERK_WEBHOOK_SIGNING_SECRET=your_webhook_secret
```

### Frontend `.env`

```env
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
VITE_AFTER_SIGN_IN_URL=/home
VITE_AFTER_SIGN_OUT_URL=/login
VITE_BASE_URL="http://localhost:8000"
```

## 📦 Installation

1. Clone the repository.
2. Install dependencies in both frontend and backend directories.
3. Configure the environment variables.
4. Start the frontend and backend development servers.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

