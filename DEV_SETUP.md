# Development Environment Setup

## Quick Start with Docker (Recommended)

1. Install Docker Desktop for Windows from docker.com
2. Start Docker Desktop
3. In the project root directory, run:
   ```
   docker-compose up -d
   ```
4. This will start MongoDB on port 27017 and Redis on port 6379

## Alternative: Manual Installation

### MongoDB Setup
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install and start the MongoDB service
3. MongoDB will be available at `mongodb://localhost:27017`

### Redis Setup
1. Download Redis from https://redis.io/download or use Redis for Windows
2. Start Redis server
3. Redis will be available at `localhost:6379`

## Starting the Application

After setting up MongoDB and Redis:

1. **Start Backend Server:**
   ```powershell
   cd backend
   npm run dev
   ```

2. **Start React Native Development:**
   ```powershell
   # In project root
   npm start
   ```

3. **Run on Device:**
   ```powershell
   # For Android
   npm run android
   
   # For iOS (requires macOS and Xcode)
   npm run ios
   ```

## Environment Variables

The backend uses these default values (configured in `backend/.env`):
- MongoDB: `mongodb://localhost:27017/localbuzz`
- Redis: `localhost:6379`
- Server Port: `5000`

## Health Check

Once the backend is running, you can check:
- Health endpoint: http://localhost:5000/health
- API base URL: http://localhost:5000/api

## Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running on port 27017
- **Redis Connection Error**: Ensure Redis is running on port 6379
- **Port Conflicts**: Change ports in `.env` file if needed