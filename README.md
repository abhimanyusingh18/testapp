# Direct Credit CRM Mobile App

A React Native mobile application for Direct Credit CRM system, converted from the original Next.js TypeScript web application.

## Features

- **Authentication System**
  - User login with email/password
  - Two-factor authentication (OTP)
  - User registration
  - Password reset functionality
  - Email verification

- **Dashboard**
  - Overview statistics
  - Recent activities
  - Quick actions
  - Real-time data visualization

- **User Management**
  - User listing with search and filters
  - User profile management
  - Role-based access control
  - Permission management

- **Customer Management**
  - Customer data management
  - Application tracking
  - Activity logs

- **Navigation**
  - Bottom tab navigation
  - Drawer navigation
  - Stack navigation for auth flows

## Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **UI Library**: React Native Paper (Material Design)
- **Navigation**: React Navigation v7
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Storage**: AsyncStorage
- **Forms**: React Hook Form
- **Charts**: React Native Chart Kit
- **Icons**: React Native Vector Icons

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── container/      # Container components
│   └── navigation/     # Navigation components
├── context/            # React Context providers
├── screens/            # Screen components
│   ├── auth/          # Authentication screens
│   ├── dashboard/     # Dashboard screens
│   ├── users/         # User management screens
│   ├── customers/     # Customer management screens
│   ├── permissions/   # Permission management screens
│   └── profile/       # Profile screens
├── services/           # API services
└── theme/             # Theme configuration
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd DCCRMMobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on specific platforms:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:3001/api/v1
```

### API Configuration

The app is configured to work with the existing backend API. Make sure your backend server is running and accessible.

## Key Features Converted from Web App

### 1. Authentication System
- Converted from Next.js pages to React Native screens
- Replaced `localStorage` with `AsyncStorage`
- Replaced `react-hot-toast` with `react-native-toast-message`
- Maintained the same API endpoints and authentication flow

### 2. UI Components
- Converted Material-UI components to React Native Paper
- Replaced CSS styling with React Native StyleSheet
- Maintained the same visual design and user experience

### 3. Navigation
- Implemented React Navigation instead of Next.js routing
- Created custom tab bar and drawer components
- Maintained the same navigation structure

### 4. State Management
- Kept the same Context API structure
- Adapted for React Native lifecycle
- Maintained the same state management patterns

### 5. API Integration
- Adapted axios configuration for React Native
- Replaced `localStorage` with `AsyncStorage` for token storage
- Maintained the same API endpoints and data structures

## Development

### Code Style
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting

### Testing
- Unit tests for utilities and services
- Integration tests for API calls
- E2E tests for critical user flows

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.