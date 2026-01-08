# Deployment Guide

This guide covers different deployment options for the VETA Netflix Clone.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended for Full-Stack)

1. **Prepare for deployment**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel`
   - Follow the prompts

3. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_jwt_secret
   TMDB_API_KEY=your_tmdb_api_key
   NODE_ENV=production
   ```

### Option 2: Railway

1. **Connect Repository**
   - Go to [Railway](https://railway.app)
   - Connect your GitHub repository
   - Select the root directory

2. **Configure Environment**
   - Add environment variables in Railway dashboard
   - Set start command: `npm start`

3. **Deploy**
   - Railway will automatically deploy on push to main branch

### Option 3: Render

1. **Create Web Service**
   - Go to [Render](https://render.com)
   - Create new Web Service from GitHub repo

2. **Configuration**
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Add environment variables

### Option 4: Heroku

1. **Prepare Heroku**
   ```bash
   npm install -g heroku
   heroku login
   heroku create your-app-name
   ```

2. **Configure Environment**
   ```bash
   heroku config:set MONGO_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set TMDB_API_KEY=your_tmdb_key
   heroku config:set NODE_ENV=production
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

## 🔧 Frontend-Only Deployment

### Netlify
1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy `frontend/dist` folder to Netlify

3. Configure redirects in `frontend/public/_redirects`:
   ```
   /api/* https://your-backend-url.com/api/:splat 200
   /* /index.html 200
   ```

### Vercel (Frontend Only)
1. Deploy only the frontend directory
2. Configure API proxy in `vercel.json`:
   ```json
   {
     "rewrites": [
       {
         "source": "/api/(.*)",
         "destination": "https://your-backend-url.com/api/$1"
       }
     ]
   }
   ```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create new cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all IPs)
5. Get connection string
6. Replace `<password>` and `<dbname>` in connection string

### Local MongoDB
```bash
# Install MongoDB locally
# macOS
brew install mongodb-community

# Ubuntu
sudo apt install mongodb

# Start MongoDB
mongod --dbpath /path/to/your/db
```

## 🔐 Environment Variables

### Required Variables
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
NODE_ENV=production
JWT_SECRET=your-super-secure-random-string
TMDB_API_KEY=your-tmdb-api-key
```

### Security Notes
- Use strong, random JWT secrets (32+ characters)
- Never commit `.env` files
- Use different secrets for different environments
- Regularly rotate API keys

## 🔍 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version compatibility
   - Ensure all dependencies are installed
   - Verify environment variables are set

2. **Database Connection Issues**
   - Verify MongoDB URI format
   - Check network access in MongoDB Atlas
   - Ensure database user has proper permissions

3. **API Issues**
   - Verify TMDB API key is valid
   - Check CORS configuration for cross-origin requests
   - Ensure backend URL is correct in frontend

4. **Frontend Not Loading**
   - Check if build completed successfully
   - Verify static file serving configuration
   - Check browser console for errors

### Performance Optimization

1. **Frontend**
   - Enable gzip compression
   - Use CDN for static assets
   - Implement lazy loading for images
   - Optimize bundle size

2. **Backend**
   - Enable compression middleware
   - Implement caching for API responses
   - Use database indexing
   - Monitor memory usage

## 📊 Monitoring

### Recommended Tools
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry
- **Analytics**: Google Analytics
- **Performance**: Lighthouse, Web Vitals

### Health Checks
Add a health check endpoint:
```javascript
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});
```

## 🔄 CI/CD Pipeline

The project includes GitHub Actions for:
- Automated testing
- Code linting
- Build verification
- Deployment (when configured)

To enable automatic deployments:
1. Add deployment secrets to GitHub repository
2. Update `.github/workflows/ci.yml` with deployment steps
3. Configure deployment triggers

## 📞 Support

If you encounter deployment issues:
1. Check the troubleshooting section
2. Review deployment platform documentation
3. Open an issue on GitHub with deployment logs

Happy deploying! 🚀