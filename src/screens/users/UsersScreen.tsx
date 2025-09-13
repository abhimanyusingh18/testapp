import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Chip,
  FAB,
  Searchbar,
  Menu,
  IconButton,
} from 'react-native-paper';
import PageContainer from '../../components/container/PageContainer';
import { userAPI } from '../../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  role: {
    name: string;
    alias: string;
  };
  is_active: boolean;
  created_at: string;
  last_login?: string;
}

const UsersScreen: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [searchQuery, users]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      
      // Mock data for demo purposes
      const mockUsers: User[] = [
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@example.com',
          role: { name: 'Administrator', alias: 'admin' },
          is_active: true,
          created_at: '2024-01-15T10:30:00Z',
          last_login: '2024-01-20T14:22:00Z'
        },
        {
          id: '2',
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          role: { name: 'Manager', alias: 'manager' },
          is_active: true,
          created_at: '2024-01-10T09:15:00Z',
          last_login: '2024-01-19T16:45:00Z'
        },
        {
          id: '3',
          name: 'Mike Johnson',
          email: 'mike.johnson@example.com',
          role: { name: 'User', alias: 'user' },
          is_active: true,
          created_at: '2024-01-12T11:20:00Z',
          last_login: '2024-01-18T13:30:00Z'
        },
        {
          id: '4',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@example.com',
          role: { name: 'Manager', alias: 'manager' },
          is_active: false,
          created_at: '2024-01-08T14:45:00Z',
          last_login: '2024-01-15T10:15:00Z'
        },
        {
          id: '5',
          name: 'David Brown',
          email: 'david.brown@example.com',
          role: { name: 'User', alias: 'user' },
          is_active: true,
          created_at: '2024-01-05T16:30:00Z',
          last_login: '2024-01-20T09:20:00Z'
        },
        {
          id: '6',
          name: 'Lisa Davis',
          email: 'lisa.davis@example.com',
          role: { name: 'Administrator', alias: 'admin' },
          is_active: true,
          created_at: '2024-01-03T12:10:00Z',
          last_login: '2024-01-20T17:30:00Z'
        }
      ];
      
      setUsers(mockUsers);
      
      // Uncomment below to use real API
      // const response = await userAPI.getAllUsers({
      //   page: 1,
      //   limit: 50,
      // });
      // setUsers(response.users || []);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const filterUsers = () => {
    if (!searchQuery.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? '#4caf50' : '#f44336';
  };

  const getStatusText = (isActive: boolean) => {
    return isActive ? 'Active' : 'Inactive';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <Card style={styles.userCard}>
      <Card.Content>
        <View style={styles.userHeader}>
          <View style={styles.userInfo}>
            <Title style={styles.userName}>{item.name}</Title>
            <Paragraph style={styles.userEmail}>{item.email}</Paragraph>
          </View>
          <View style={styles.userActions}>
            <Chip
              style={[
                styles.statusChip,
                { backgroundColor: getStatusColor(item.is_active) + '20' },
              ]}
              textStyle={{ color: getStatusColor(item.is_active) }}
            >
              {getStatusText(item.is_active)}
            </Chip>
            <Menu
              visible={false}
              onDismiss={() => {}}
              anchor={
                <IconButton
                  icon="dots-vertical"
                  onPress={() => {}}
                />
              }
            >
              <Menu.Item onPress={() => {}} title="Edit" />
              <Menu.Item onPress={() => {}} title="View Details" />
              <Menu.Item onPress={() => {}} title="Deactivate" />
            </Menu>
          </View>
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.roleText}>Role: {item.role.name}</Text>
          <Text style={styles.dateText}>
            Joined: {formatDate(item.created_at)}
          </Text>
          {item.last_login && (
            <Text style={styles.dateText}>
              Last Login: {formatDate(item.last_login)}
            </Text>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No users found</Text>
      <Paragraph style={styles.emptyStateSubtext}>
        {searchQuery ? 'Try adjusting your search terms' : 'Users will appear here once they are added'}
      </Paragraph>
    </View>
  );

  return (
    <PageContainer title="Users" description="Manage system users">
      <View style={styles.container}>
        <Searchbar
          placeholder="Search users..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />

        <FlatList
          data={filteredUsers}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={renderEmptyState}
        />

        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => {
            // Navigate to add user screen
          }}
        />
      </View>
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBar: {
    marginBottom: 16,
    elevation: 2,
  },
  listContainer: {
    paddingBottom: 80,
  },
  userCard: {
    marginBottom: 12,
    elevation: 2,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  userActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusChip: {
    marginRight: 8,
  },
  userDetails: {
    marginTop: 8,
  },
  roleText: {
    fontSize: 14,
    color: '#1976d2',
    fontWeight: '600',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#1976d2',
  },
});

export default UsersScreen;
