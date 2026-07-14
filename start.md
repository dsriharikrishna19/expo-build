# Expo Build Learning - Quick Start

## Local Development
To start the Metro bundler and run the app locally on Expo Go:
```bash
npx expo start --clear
```

## Local Native Build (Emulator/Device)
To compile the native Android code on your machine and launch it directly onto a connected emulator or device:
```bash
npx expo run:android
```

## Cloud Build (EAS)
To send the project to Expo Application Services (EAS) for a cloud build that generates a downloadable `.apk`:
```bash
eas build -p android --profile preview --clear-cache
```

## Web Build
To run the Expo project on the web:
```bash
npx expo start --web
```

## Diagnostics & Health Check
To check your project for common issues and ensure your environment/dependencies are healthy:
```bash
npx expo-doctor
```

## Linting
To run ESLint and check for code quality issues and errors:
```bash
npm run lint
```
*(Make sure `"lint": "expo lint"` is in your `package.json` scripts)*

## Formatting
To format your code automatically using Prettier:
```bash
npx prettier --write "**/*.{js,jsx,ts,tsx,json,css,md}"
```
