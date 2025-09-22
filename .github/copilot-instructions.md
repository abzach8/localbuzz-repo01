# Local Buzz - Marketplace Mobile App

This is a React Native mobile application with Node.js backend for a marketplace that connects shoppers, merchants, and couriers through a bidding system.

## Project Structure
- Frontend: React Native with TypeScript
- Backend: Node.js with Express
- Database: MongoDB
- Authentication: Role-based (Shopper, Merchant, Courier)
- Key Features: Image search with AI, bidding system, delivery tracking, analytics

## Development Guidelines
- Use TypeScript for type safety
- Follow React Native best practices
- Implement proper error handling
- Use async/await for asynchronous operations
- Follow RESTful API conventions for backend
- Implement proper authentication and authorization
- Use proper state management (Redux/Context API)
- Follow responsive design principles for mobile

## Getting Started
1. Install Node.js (version 16 or higher)
2. Install React Native development environment
3. Run `npm install` in root directory
4. Run `cd backend && npm install` for backend dependencies
5. Configure environment variables in `backend/.env`
6. Start backend: `cd backend && npm run dev`
7. Start React Native: `npm start`
8. Run on device: `npm run android` or `npm run ios`

For detailed instructions, see `LAUNCH_INSTRUCTIONS.md`