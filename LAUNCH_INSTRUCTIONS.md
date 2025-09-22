# 🚀 Local Buzz Marketplace App - Launch Instructions

## Prerequisites Installation

### 1. Install Node.js
1. Download Node.js from [nodejs.org](https://nodejs.org/) (LTS version recommended)
2. Run the installer and follow the setup wizard
3. Verify installation by opening PowerShell and running:
   ```powershell
   node --version
   npm --version
   ```

### 2. Install React Native Development Environment

#### For Android Development:
1. **Install Java Development Kit (JDK)**
   - Download JDK 17 from [Oracle](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
   - Install and set JAVA_HOME environment variable

2. **Install Android Studio**
   - Download from [developer.android.com](https://developer.android.com/studio)
   - Install Android SDK (API level 33 or higher)
   - Set ANDROID_HOME environment variable
   - Add platform-tools to PATH

3. **Install React Native CLI**
   ```powershell
   npm install -g @react-native-community/cli
   ```

#### For iOS Development (Mac only):
1. Install Xcode from the Mac App Store
2. Install Xcode Command Line Tools: `xcode-select --install`
3. Install CocoaPods: `sudo gem install cocoapods`

### 3. Install MongoDB (Optional - for local development)
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start the MongoDB service
3. Alternative: Use MongoDB Atlas (cloud database)

### 4. Install Redis (Optional - for caching)
1. Download Redis from [redis.io](https://redis.io/download)
2. Install and start Redis service
3. Alternative: Use Redis Cloud for production

## 🚀 Project Setup & Launch

### Step 1: Install Dependencies
Open PowerShell in the project root directory and run:

```powershell
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Configure Environment Variables
Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/localbuzz

# Redis Configuration (optional)
REDIS_URL=redis://localhost:6379

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
```

### Step 3: Start Development Servers

#### Terminal 1: Start Backend Server
```powershell
cd backend
npm run dev
```

#### Terminal 2: Start React Native Metro Server
```powershell
npm start
```

#### Terminal 3: Run Mobile App
For Android:
```powershell
npm run android
```

For iOS (Mac only):
```powershell
npm run ios
```

## 📱 App Features Overview

### 🛍️ Shopper Experience
1. **Welcome & Authentication**
   - Role-based registration (Shopper, Merchant, Courier)
   - Secure login with JWT authentication

2. **Image-Based Product Search**
   - Upload photos of desired products
   - AI-powered product recognition
   - Create shopping requests with specifications

3. **Bidding System**
   - Receive bids from multiple merchants
   - Compare prices and merchant ratings
   - Select best offer and place order

4. **Order Tracking**
   - Real-time order status updates
   - Live courier location tracking
   - Delivery confirmation with photos

### 🏪 Merchant Experience
1. **Dashboard & Analytics**
   - Business performance metrics
   - Revenue tracking and insights
   - Order history and trends

2. **Bid Management**
   - View shopper requests in real-time
   - Place competitive bids on requests
   - Manage inventory and product catalog

3. **Order Processing**
   - Receive and fulfill orders
   - Update order status and tracking
   - Customer communication tools

### 🚚 Courier Experience
1. **Delivery Dashboard**
   - Available delivery requests
   - Earnings tracking and history
   - Performance metrics

2. **Route Management**
   - GPS-enabled navigation
   - Optimized delivery routes
   - Real-time location sharing

3. **Order Fulfillment**
   - Pickup confirmations with photos
   - Delivery status updates
   - Customer communication

## 🛠️ Development Tools

### VS Code Extensions (Recommended)
- React Native Tools
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- TypeScript Importer
- Auto Import - ES6, TS, JSX, TSX

### Debugging
- **React Native Debugger**: Standalone debugging tool
- **Flipper**: Mobile app debugger by Facebook
- **Chrome DevTools**: For debugging React Native apps

### Testing
```powershell
# Run frontend tests
npm test

# Run backend tests
cd backend
npm test
```

## 🔧 Troubleshooting

### Common Issues

#### "npm is not recognized"
- Reinstall Node.js from [nodejs.org](https://nodejs.org/)
- Restart PowerShell/Command Prompt

#### "Android SDK not found"
- Ensure ANDROID_HOME is set correctly
- Add platform-tools to PATH
- Restart VS Code and terminals

#### "Metro bundler issues"
```powershell
npx react-native start --reset-cache
```

#### "Android build failures"
```powershell
cd android
./gradlew clean
cd ..
npm run android
```

#### "Backend connection issues"
- Ensure MongoDB is running
- Check environment variables in `.env`
- Verify firewall settings

### Performance Optimization
- Enable Hermes engine for better performance
- Use Flipper for memory profiling
- Optimize images and assets
- Implement proper state management

## 📚 Documentation

- **API Documentation**: Check `/backend/src/routes/` for endpoint details
- **Component Library**: Browse `/src/components/` for reusable components
- **State Management**: Review `/src/store/` for Redux implementation
- **Navigation**: Examine `/src/navigation/` for screen routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the project documentation
3. Search existing GitHub issues
4. Create a new issue with detailed description

---

**Happy coding! 🚀** Your Local Buzz marketplace app is ready for development!