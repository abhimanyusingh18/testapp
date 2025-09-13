import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';

// Context Providers
import { AuthProvider } from './src/context/AuthContext';

// Screens
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import ForgotPasswordScreen from './src/screens/auth/ForgotPasswordScreen';
import ResetPasswordScreen from './src/screens/auth/ResetPasswordScreen';
import VerifyOTPScreen from './src/screens/auth/VerifyOTPScreen';
import DashboardScreen from './src/screens/dashboard/DashboardScreen';
import UsersScreen from './src/screens/users/UsersScreen';
import CustomersScreen from './src/screens/customers/CustomersScreen';
import PermissionsScreen from './src/screens/permissions/PermissionsScreen';
import ProfileScreen from './src/screens/profile/ProfileScreen';

// Components
import CustomDrawerContent from './src/components/navigation/CustomDrawerContent';
import CustomTabBar from './src/components/navigation/CustomTabBar';

// Hooks
import { useAuth } from './src/context/AuthContext';

// Theme
import { theme } from './src/theme/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Auth Stack
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyle: { backgroundColor: '#fff' },
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
    <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{
      headerShown: false,
    }}
  >
    <Tab.Screen 
      name="Dashboard" 
      component={DashboardScreen}
      options={{
        tabBarLabel: 'Dashboard',
        tabBarIcon: 'home',
      }}
    />
    <Tab.Screen 
      name="Users" 
      component={UsersScreen}
      options={{
        tabBarLabel: 'Users',
        tabBarIcon: 'users',
      }}
    />
    <Tab.Screen 
      name="Customers" 
      component={CustomersScreen}
      options={{
        tabBarLabel: 'Customers',
        tabBarIcon: 'user-group',
      }}
    />
    <Tab.Screen 
      name="Permissions" 
      component={PermissionsScreen}
      options={{
        tabBarLabel: 'Permissions',
        tabBarIcon: 'shield',
      }}
    />
  </Tab.Navigator>
);

// Drawer Navigator
const MainDrawer = () => (
  <Drawer.Navigator
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={{
      headerShown: false,
      drawerStyle: {
        backgroundColor: '#fff',
        width: 280,
      },
    }}
  >
    <Drawer.Screen name="MainTabs" component={MainTabs} />
    <Drawer.Screen name="Profile" component={ProfileScreen} />
  </Drawer.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // You can add a loading screen here
    return null;
  }

  return (
    <NavigationContainer>
      {user ? <MainDrawer /> : <AuthStack />}
    </NavigationContainer>
  );
};

// Main App Component
export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <StatusBar style="auto" />
        <AppNavigator />
        <Toast />
      </AuthProvider>
    </PaperProvider>
  );
}
