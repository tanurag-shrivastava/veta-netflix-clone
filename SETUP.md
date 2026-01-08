# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/veta-netflix-clone.git
cd veta-netflix-clone
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Set Up Environment Variables
```bash
# Copy the example file
cp .env.example .env
```

Then edit `.env` and add your actual values:
- **MONGO_URI**: Get from [MongoDB Atlas](https://cloud.mongodb.com/)
- **TMDB_API_KEY**: Get from [TMDB](https://www.themoviedb.org/settings/api)
- **JWT_SECRET**: Use a strong random string

### 4. Start the Application
```bash
# Start backend (Terminal 1)
npm run dev

# Start frontend (Terminal 2)
cd frontend
npm run dev
```

### 5. Open Your Browser
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 🎬 You're Ready!
Your Netflix clone is now running locally!