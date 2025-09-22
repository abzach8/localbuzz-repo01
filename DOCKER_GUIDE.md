# Docker Development Guide for Local Buzz

This guide helps you set up and run the Local Buzz marketplace app using Docker for development.

## Prerequisites

- Docker Desktop installed and running
- Node.js 16+ (for local development if needed)
- Git

## Quick Start

### 1. Clone and Setup
```bash
git clone <your-repo-url>
cd local-buzz
npm run setup
```

### 2. Start with Docker (Recommended)
```bash
# Start all services (databases, backend, frontend)
npm run docker:up

# Or start in detached mode
npm run docker:up-d
```

### 3. Development Options

#### Option A: Full Docker Development
```bash
# Start everything with Docker
npm run docker:up

# View logs
npm run docker:logs

# Restart services
npm run docker:restart
```

#### Option B: Hybrid Development (Databases in Docker, Apps local)
```bash
# Start only databases
npm run db:start

# Start backend locally (in another terminal)
npm run backend-dev

# Start React Native Metro bundler (in another terminal)
npm start
```

## Service URLs

- **Backend API**: http://localhost:3000
- **Frontend Metro**: http://localhost:8081
- **MongoDB**: mongodb://localhost:27017
- **Redis**: redis://localhost:6379

## Docker Commands

### Basic Operations
```bash
# Build containers
npm run docker:build

# Start services
npm run docker:up

# Stop services
npm run docker:down

# View logs
npm run docker:logs
```

### Development Commands
```bash
# Start only databases
npm run db:start

# Hybrid development mode
npm run dev:docker

# Local development mode
npm run dev:local
```

### Maintenance
```bash
# Clean up containers and volumes
npm run docker:clean

# Restart all services
npm run docker:restart

# View specific service logs
npm run docker:logs-backend
npm run docker:logs-frontend
```

## Environment Configuration

### Backend Environment
Copy `backend/.env.example` to `backend/.env` and configure:

```env
# For Docker development
MONGODB_URI=mongodb://mongodb:27017/localbuzz
REDIS_URL=redis://redis:6379

# For local development
# MONGODB_URI=mongodb://localhost:27017/localbuzz
# REDIS_URL=redis://localhost:6379
```

## Connecting to Your Mobile Device

### Android
1. Start the services: `npm run docker:up-d`
2. Get your computer's IP address
3. Run: `adb reverse tcp:8081 tcp:8081` (for Metro bundler)
4. Run: `adb reverse tcp:3000 tcp:3000` (for backend API)
5. Run: `npm run android`

### iOS
1. Start the services: `npm run docker:up-d`
2. Make sure your Mac and iOS device are on the same WiFi network
3. Update the backend URL in your React Native app to use your Mac's IP
4. Run: `npm run ios`

## Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 3000, 8081, 27017, 6379 are available
2. **Permission denied**: On Linux/Mac, you might need to run with `sudo`
3. **Build fails**: Clean Docker cache with `npm run docker:clean`

### Reset Everything
```bash
npm run docker:clean
npm run docker:build
npm run docker:up
```

### Check Service Health
```bash
# Check backend health
curl http://localhost:3000/health

# Check MongoDB connection
docker exec -it localbuzz-mongodb mongosh --eval "db.adminCommand('ping')"

# Check Redis connection
docker exec -it localbuzz-redis redis-cli ping
```

## Development Workflow

1. **Make code changes** - Files are automatically synced via volumes
2. **Backend changes** - Auto-restart with nodemon
3. **Frontend changes** - Metro bundler will reload automatically
4. **View logs** - `npm run docker:logs` to see all service logs
5. **Debug** - Use `docker exec -it localbuzz-backend sh` to access container

## Production Build

```bash
# Build production images
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## VS Code Integration

Install the Docker extension for VS Code to:
- View and manage containers
- View logs directly in VS Code
- Attach to running containers for debugging