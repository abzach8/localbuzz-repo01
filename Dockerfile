# Dockerfile for React Native Metro bundler (Development)
FROM node:20-alpine

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with legacy peer deps to handle React Native conflicts
RUN npm ci --legacy-peer-deps && npm cache clean --force

# Copy source code
COPY . .

# Create necessary directories
RUN mkdir -p /tmp/metro-cache

# Expose Metro bundler port
EXPOSE 8081

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start Metro bundler
CMD ["npm", "start", "--", "--host", "0.0.0.0", "--reset-cache"]