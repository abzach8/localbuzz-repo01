# Node.js Installation & Setup Guide

## Node.js Not Found - Installation Required

It appears Node.js is not properly installed or not available in your system PATH. Here's how to resolve this:

### Step 1: Download and Install Node.js

1. **Visit the Official Website**
   - Go to [https://nodejs.org](https://nodejs.org)
   - Download the **LTS version** (recommended for most users)

2. **Run the Installer**
   - Double-click the downloaded `.msi` file
   - **Important**: During installation, make sure to check:
     - ✅ "Add to PATH" option
     - ✅ "Install additional tools for Node.js" (if prompted)

3. **Verify Installation**
   - **Close ALL PowerShell/Command Prompt windows**
   - **Restart VS Code completely**
   - Open a new PowerShell terminal
   - Run these commands:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., v18.17.0, 9.6.7)

### Step 2: If Node.js Still Not Found

If you still get "command not found" errors:

#### Option A: Manual PATH Configuration
1. Press `Windows + R`, type `sysdm.cpl`, press Enter
2. Click "Environment Variables"
3. In "System Variables", find and select "Path", click "Edit"
4. Click "New" and add: `C:\Program Files\nodejs\`
5. Click "OK" on all dialogs
6. **Restart your computer**

#### Option B: Alternative Installation Methods

**Using Chocolatey (if installed):**
```powershell
choco install nodejs
```

**Using Winget (Windows 10/11):**
```powershell
winget install OpenJS.NodeJS
```

**Using Scoop (if installed):**
```powershell
scoop install nodejs
```

### Step 3: Install Project Dependencies

Once Node.js is working, run these commands in the project directory:

```powershell
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 4: Start Development

```powershell
# Terminal 1: Start backend server
cd backend
npm run dev

# Terminal 2: Start React Native Metro
npm start

# Terminal 3: Run on Android (requires Android Studio)
npm run android
```

## Current Project Status

✅ **Project Structure Created**
- React Native frontend with TypeScript
- Node.js backend with Express
- Complete folder structure
- All screen components created
- Redux store configured
- API services implemented

✅ **Features Implemented**
- Role-based authentication (Shopper, Merchant, Courier)
- Navigation system with tab navigation
- Type definitions for all data models
- Backend API endpoints structure
- Real-time socket.io integration
- Image upload capabilities
- Bidding system foundation

## Next Steps After Node.js Installation

1. **Install Dependencies** (as shown above)
2. **Setup Environment Variables**
   - Copy `backend/.env.example` to `backend/.env`
   - Configure database URLs and API keys
3. **Install React Native CLI**
   ```powershell
   npm install -g @react-native-community/cli
   ```
4. **Setup Android Development Environment**
   - Install Android Studio
   - Configure Android SDK
   - Set ANDROID_HOME environment variable

## Troubleshooting

### Common Issues:
- **"npm not found"** → Node.js not in PATH, restart terminal/VS Code
- **Permission errors** → Run PowerShell as Administrator
- **Installation fails** → Clear npm cache: `npm cache clean --force`

### Getting Help:
- Check LAUNCH_INSTRUCTIONS.md for detailed setup
- Review README.md for project overview
- Ensure all prerequisites are installed

---

**The project is ready for development once Node.js is properly installed! 🚀**