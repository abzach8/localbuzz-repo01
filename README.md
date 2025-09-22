# Local Buzz - Marketplace Mobile App

A React Native mobile application with Node.js backend for a marketplace that connects shoppers, merchants, and couriers through a bidding system.

## 🚀 Features

### For Shoppers
- **Image-based Product Search**: Upload photos to find products with AI assistance
- **Smart Bidding System**: Receive bids from multiple merchants
- **Real-time Tracking**: Track your orders from purchase to delivery
- **Secure Payments**: Multiple payment options with secure processing

### For Merchants
- **Bid Management**: Place competitive bids on shopper requests
- **Inventory Management**: Manage your products and stock
- **Order Processing**: Handle orders efficiently with built-in tools
- **Analytics Dashboard**: Track your business performance

### For Couriers
- **Delivery Management**: Accept and manage delivery requests
- **Real-time Navigation**: GPS-enabled route optimization
- **Earnings Tracking**: Monitor your delivery earnings
- **Flexible Schedule**: Work on your own terms

## 🛠 Tech Stack

### Frontend (React Native)
- **React Native** with TypeScript
- **Redux Toolkit** for state management
- **React Navigation** for routing
- **React Native Paper** for UI components
- **React Native Maps** for location services
- **React Native Camera** for image capture

### Backend (Node.js)
- **Express.js** with TypeScript
- **MongoDB** with Mongoose ODM
- **Redis** for caching and sessions
- **Socket.io** for real-time communication
- **JWT** for authentication
- **Cloudinary** for image storage

## 📋 Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (version 16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **React Native Development Environment**
   - Follow the [React Native CLI Quickstart](https://reactnative.dev/docs/environment-setup)
   - Install Android Studio for Android development
   - Install Xcode for iOS development (Mac only)

3. **MongoDB** (local installation or MongoDB Atlas account)
   - [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   - Or create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)

4. **Redis** (optional, for caching)
   - [Redis Download](https://redis.io/download)
   - Or use Redis Cloud for production

## 🚀 Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Environment Configuration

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
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
```

### 3. Start the Development Servers

```bash
# Terminal 1: Start the backend server
npm run backend-dev

# Terminal 2: Start the React Native Metro server
npm start

# Terminal 3: Run on Android
npm run android

# Or run on iOS (Mac only)
npm run ios
```

## 📱 Running the App

### Android
1. Connect an Android device via USB or start an Android emulator
2. Enable USB Debugging on your device
3. Run: `npm run android`

### iOS (Mac only)
1. Open iOS Simulator or connect an iOS device
2. Run: `npm run ios`

## 🏗 Project Structure

```
local-buzz/
├── src/                          # React Native source code
│   ├── components/               # Reusable components
│   ├── screens/                  # Screen components
│   │   ├── auth/                 # Authentication screens
│   │   ├── shopper/              # Shopper role screens
│   │   ├── merchant/             # Merchant role screens
│   │   ├── courier/              # Courier role screens
│   │   └── common/               # Shared screens
│   ├── navigation/               # Navigation configuration
│   ├── store/                    # Redux store and slices
│   ├── services/                 # API services
│   ├── utils/                    # Utility functions
│   └── types/                    # TypeScript type definitions
├── backend/                      # Node.js backend
│   ├── src/
│   │   ├── controllers/          # Route controllers
│   │   ├── models/               # Database models
│   │   ├── routes/               # API routes
│   │   ├── middleware/           # Custom middleware
│   │   ├── services/             # Business logic services
│   │   ├── utils/                # Backend utilities
│   │   └── config/               # Configuration files
│   └── dist/                     # Compiled JavaScript
└── docs/                         # Documentation
```

## 🔧 Available Scripts

### Frontend Scripts
```bash
npm start                         # Start Metro bundler
npm run android                   # Run on Android
npm run ios                       # Run on iOS
npm run lint                      # Run ESLint
npm test                          # Run tests
```

### Backend Scripts
```bash
npm run backend                   # Start production server
npm run backend-dev               # Start development server with nodemon
npm run install-all               # Install all dependencies (frontend + backend)
```

## 🌟 Key Features Implementation

### Authentication System
- **Multi-role registration** (Shopper, Merchant, Courier)
- **JWT-based authentication**
- **Role-based access control**
- **Password encryption** with bcrypt

### Image Search with AI
- **Camera integration** for product photos
- **Image upload** to cloud storage
- **AI-powered product recognition**
- **Search suggestions** based on image analysis

### Real-time Bidding System
- **Socket.io** for real-time bid updates
- **Automated bid expiration**
- **Bid comparison** and selection tools
- **Push notifications** for bid activities

### Delivery Tracking
- **GPS location tracking**
- **Route optimization**
- **Real-time status updates**
- **Delivery confirmation** with photos

### Analytics Dashboard
- **Performance metrics** for all user roles
- **Revenue tracking** for merchants
- **Delivery statistics** for couriers
- **Order analytics** for shoppers

## 🔐 Security Features

- **JWT Authentication** with refresh tokens
- **Password hashing** with bcrypt
- **Rate limiting** to prevent abuse
- **Input validation** and sanitization
- **CORS configuration** for secure cross-origin requests
- **Helmet.js** for security headers

## 📊 Database Schema

### User Roles
- **Shoppers**: Create requests, place orders, track deliveries
- **Merchants**: View requests, place bids, fulfill orders
- **Couriers**: Accept deliveries, track routes, confirm completions

### Key Collections
- `users` - User profiles and authentication
- `requests` - Shopping requests with images and specifications
- `bids` - Merchant bids on requests
- `orders` - Confirmed orders and payment info
- `deliveries` - Courier assignments and tracking

## 🚀 Deployment

### Backend Deployment
- Deploy to **Heroku**, **AWS**, or **DigitalOcean**
- Configure environment variables
- Set up **MongoDB Atlas** for production database
- Configure **Redis Cloud** for production caching

### Mobile App Deployment
- **Android**: Build APK/AAB and publish to Google Play Store
- **iOS**: Build IPA and publish to Apple App Store
- Use **CodePush** for over-the-air updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build failures**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

3. **iOS build failures (Mac only)**
   ```bash
   cd ios
   pod install
   cd ..
   npm run ios
   ```

4. **Backend connection issues**
   - Check if MongoDB is running
   - Verify environment variables
   - Check firewall settings

### Getting Help

- **Issues**: [GitHub Issues](https://github.com/yourusername/local-buzz/issues)
- **Documentation**: Check the `/docs` folder for detailed guides
- **Community**: Join our development community for support

---

**Local Buzz** - Connecting communities through smart marketplace technology 🚀