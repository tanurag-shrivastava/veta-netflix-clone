# VETA - Netflix Clone 🎬

A full-stack Netflix clone built with the MERN stack, featuring user authentication, movie/TV show browsing, search functionality, and trailer streaming.

![Demo App](/frontend/public/screenshot-for-readme.png)

## ✨ Features

-   🔐 **User Authentication** - Secure JWT-based signup/login system
-   🎬 **Browse Content** - Discover trending movies and TV shows
-   � **Advanced Search** - Search for movies, TV shows, and actors
-   🎥 **Watch Trailers** - Stream trailers using React Player
-   � **Responsive Design** - Mobile-first design with Tailwind CSS
-   📚 **Search History** - Track and manage your search history
-   🎯 **Similar Content** - Get recommendations based on current content
-   🌟 **Modern UI** - Netflix-inspired interface with smooth animations

## 🛠️ Tech Stack

**Frontend:**
- React.js 18.3.1
- Vite (Build tool)
- Tailwind CSS
- Zustand (State management)
- React Router DOM
- Axios
- React Player
- Lucide React (Icons)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs (Password hashing)
- TMDB API Integration

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB installation
- TMDB API key ([Get it here](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/veta-netflix-clone.git
   cd veta-netflix-clone
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd frontend
   npm install
   cd ..
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory and add your configuration:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your actual values:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   NODE_ENV=development
   JWT_SECRET=your_super_secure_jwt_secret
   TMDB_API_KEY=your_tmdb_api_key
   ```

4. **Start the application**
   
   **Development mode:**
   ```bash
   # Start backend (from root directory)
   npm run dev
   
   # Start frontend (in a new terminal)
   cd frontend
   npm run dev
   ```
   
   **Production mode:**
   ```bash
   # Build and start
   npm run build
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:5173 (development) or http://localhost:5000 (production)
   - Backend API: http://localhost:5000/api/v1

## 📁 Project Structure

```
veta-netflix-clone/
├── backend/
│   ├── config/          # Database and environment configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware (auth, etc.)
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # External API services (TMDB)
│   ├── utils/           # Utility functions
│   └── server.js        # Express server setup
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── pages/       # Page components
│   │   ├── store/       # Zustand state management
│   │   ├── utils/       # Utility functions
│   │   └── App.jsx      # Main App component
│   └── package.json
├── .env.example         # Environment variables template
├── .gitignore
├── package.json         # Backend dependencies
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/authCheck` - Check authentication status

### Movies
- `GET /api/v1/movie/trending` - Get trending movies
- `GET /api/v1/movie/:id/trailers` - Get movie trailers
- `GET /api/v1/movie/:id/details` - Get movie details
- `GET /api/v1/movie/:id/similar` - Get similar movies
- `GET /api/v1/movie/:category` - Get movies by category

### TV Shows
- `GET /api/v1/tv/trending` - Get trending TV shows
- `GET /api/v1/tv/:id/trailers` - Get TV show trailers
- `GET /api/v1/tv/:id/details` - Get TV show details
- `GET /api/v1/tv/:id/similar` - Get similar TV shows
- `GET /api/v1/tv/:category` - Get TV shows by category

### Search
- `GET /api/v1/search/movie/:query` - Search movies
- `GET /api/v1/search/tv/:query` - Search TV shows
- `GET /api/v1/search/person/:query` - Search actors
- `GET /api/v1/search/history` - Get search history
- `DELETE /api/v1/search/history/:id` - Delete search history item

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number | No (default: 5000) |
| `MONGO_URI` | MongoDB connection string | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `TMDB_API_KEY` | The Movie Database API key | Yes |

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `frontend/dist` folder
3. Set environment variables in your hosting platform

### Backend (Heroku/Railway/Render)
1. Set all environment variables
2. Ensure `NODE_ENV=production`
3. The app will serve frontend files in production mode

### Full-Stack (Single Platform)
The app is configured to serve the frontend from the backend in production mode.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie/TV show data
- Netflix for the design inspiration
- React and Node.js communities for excellent documentation

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**⭐ Star this repository if you found it helpful!**
