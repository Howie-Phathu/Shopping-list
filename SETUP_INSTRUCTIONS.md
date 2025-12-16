# Setup Instructions

This document provides detailed instructions for setting up and running the Shopping List App.

## Prerequisites

### Required Software

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Expo CLI**
   - Install globally: `npm install -g expo-cli`
   - Verify installation: `expo --version`

### Mobile Device Setup

#### For iOS (iPhone/iPad)
- Install **Expo Go** from the App Store
- Ensure your device and computer are on the same Wi-Fi network

#### For Android
- Install **Expo Go** from Google Play Store
- Ensure your device and computer are on the same Wi-Fi network
- Or use an Android emulator (Android Studio)

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd shop
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React Native
- Expo
- Redux Toolkit
- React Redux
- AsyncStorage
- Toast Message library

### Step 3: Start the Development Server

```bash
npm start
```

This will:
- Start the Metro bundler
- Display a QR code in the terminal
- Open Expo DevTools in your browser

### Step 4: Run on Your Device

#### Option A: Using Expo Go App (Recommended)

1. Open the **Expo Go** app on your device
2. Scan the QR code displayed in the terminal
3. Wait for the app to load

#### Option B: Using Emulator/Simulator

**For iOS Simulator (Mac only):**
```bash
npm run ios
```

**For Android Emulator:**
```bash
npm run android
```

**For Web Browser:**
```bash
npm run web
```

## Troubleshooting Setup Issues

### Issue: Metro Bundler Won't Start

**Solution:**
```bash
# Clear cache and restart
expo start -c
```

### Issue: Dependencies Not Installing

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Expo CLI Not Found

**Solution:**
```bash
# Install Expo CLI globally
npm install -g expo-cli

# Or use npx
npx expo start
```

### Issue: Cannot Connect to Device

**Solutions:**
1. Ensure both devices are on the same Wi-Fi network
2. Try using tunnel mode: `expo start --tunnel`
3. Check firewall settings
4. For Android, enable USB debugging if using USB connection

### Issue: AsyncStorage Errors

**Solution:**
```bash
# Ensure AsyncStorage is installed
npm install @react-native-async-storage/async-storage

# Clear app data and restart
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

## Development Workflow

### Making Changes

1. Edit files in `src/` directory
2. Changes will hot-reload automatically
3. Check the terminal for any errors
4. Test on your device/emulator

### Debugging

1. **React Native Debugger**: Install from https://github.com/jhen0409/react-native-debugger
2. **Expo DevTools**: Automatically opens when you run `npm start`
3. **Console Logs**: Check terminal and device console
4. **Redux DevTools**: Use React Native Debugger for Redux state inspection

## Building for Production

### Create Standalone Build

**For Android:**
```bash
expo build:android
```

**For iOS:**
```bash
expo build:ios
```

**Note:** You'll need an Expo account and appropriate certificates for production builds.

## Project Structure Overview

```
shop/
├── src/
│   ├── components/          # React components
│   ├── store/               # Redux store, actions, reducers
│   └── __tests__/           # Test files
├── assets/                  # Images, fonts, etc. (create if needed)
├── App.js                   # Main app component
├── app.json                 # Expo configuration
├── package.json             # Dependencies
└── README.md                # Project documentation
```

## Environment Variables

Currently, no environment variables are required. If needed in the future:
1. Create a `.env` file in the root directory
2. Add variables: `VARIABLE_NAME=value`
3. Install `react-native-dotenv` if needed

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)

## Getting Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review error messages in the terminal
3. Check Expo documentation
4. Review React Native and Redux documentation

## Next Steps

After successful setup:
1. Read the USER_GUIDE.md for app usage
2. Review README.md for technical details
3. Explore the codebase in `src/` directory
4. Run tests to verify everything works

---

Happy coding! 🚀

