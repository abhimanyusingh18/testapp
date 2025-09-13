import React from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import {
  Text,
  Drawer,
  Avatar,
  Divider,
  Button,
} from 'react-native-paper';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';
import { useAuth } from '../../context/AuthContext';

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const { user, logout } = useAuth();

  const menuItems = [
    {
      label: 'Dashboard',
      icon: 'home',
      onPress: () => props.navigation.navigate('MainTabs', { screen: 'Dashboard' }),
    },
    {
      label: 'Users',
      icon: 'account-group',
      onPress: () => props.navigation.navigate('MainTabs', { screen: 'Users' }),
    },
    {
      label: 'Customers',
      icon: 'account-heart',
      onPress: () => props.navigation.navigate('MainTabs', { screen: 'Customers' }),
    },
    {
      label: 'Permissions',
      icon: 'shield',
      onPress: () => props.navigation.navigate('MainTabs', { screen: 'Permissions' }),
    },
    {
      label: 'Profile',
      icon: 'account',
      onPress: () => props.navigation.navigate('Profile'),
    },
  ];

  const handleLogout = () => {
    logout();
    props.navigation.closeDrawer();
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../../../assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>Direct Credit CRM</Text>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <Avatar.Text
            size={60}
            label={user?.name?.charAt(0) || 'U'}
            style={styles.avatar}
          />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{user?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
            <Text style={styles.userRole}>{user?.role?.name || 'User'}</Text>
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <Drawer.Item
              key={index}
              label={item.label}
              icon={item.icon}
              onPress={item.onPress}
              style={styles.menuItem}
              labelStyle={styles.menuLabel}
            />
          ))}
        </View>

        <Divider style={styles.divider} />

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button
            mode="outlined"
            onPress={handleLogout}
            icon="logout"
            style={styles.logoutButton}
            labelStyle={styles.logoutLabel}
          >
            Logout
          </Button>
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#1976d2',
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 12,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  avatar: {
    backgroundColor: '#1976d2',
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  userRole: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '600',
  },
  divider: {
    marginVertical: 8,
  },
  menuContainer: {
    paddingVertical: 8,
  },
  menuItem: {
    marginHorizontal: 8,
    marginVertical: 2,
  },
  menuLabel: {
    fontSize: 16,
  },
  logoutContainer: {
    padding: 16,
    marginTop: 'auto',
  },
  logoutButton: {
    borderColor: '#f44336',
  },
  logoutLabel: {
    color: '#f44336',
  },
});

export default CustomDrawerContent;
