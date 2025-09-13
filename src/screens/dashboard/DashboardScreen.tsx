import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Title, Paragraph, Button } from 'react-native-paper';
import PageContainer from '../../components/container/PageContainer';
import { useAuth } from '../../context/AuthContext';

const DashboardScreen: React.FC = () => {
  const { user } = useAuth();

  const statsData = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: 'account-group',
    },
    {
      title: 'Active Customers',
      value: '5,678',
      change: '+8%',
      changeType: 'positive',
      icon: 'account-heart',
    },
    {
      title: 'Revenue',
      value: '$45,678',
      change: '+15%',
      changeType: 'positive',
      icon: 'currency-usd',
    },
    {
      title: 'Applications',
      value: '234',
      change: '-3%',
      changeType: 'negative',
      icon: 'file-document',
    },
  ];

  const recentActivities = [
    {
      id: '1',
      title: 'New customer registered',
      description: 'John Doe completed registration',
      time: '2 minutes ago',
      type: 'customer',
    },
    {
      id: '2',
      title: 'Application approved',
      description: 'Loan application #12345 approved',
      time: '1 hour ago',
      type: 'application',
    },
    {
      id: '3',
      title: 'User role updated',
      description: 'Sarah Wilson promoted to Manager',
      time: '3 hours ago',
      type: 'user',
    },
    {
      id: '4',
      title: 'Payment received',
      description: 'Payment of $2,500 received from ABC Corp',
      time: '5 hours ago',
      type: 'payment',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'customer':
        return 'account-plus';
      case 'application':
        return 'file-check';
      case 'user':
        return 'account-cog';
      case 'payment':
        return 'credit-card';
      default:
        return 'information';
    }
  };

  const getChangeColor = (changeType: string) => {
    return changeType === 'positive' ? '#4caf50' : '#f44336';
  };

  return (
    <PageContainer title="Dashboard" description="Welcome to your CRM dashboard">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <Card style={styles.welcomeCard}>
          <Card.Content>
            <Title>Welcome back, {user?.name || 'User'}!</Title>
            <Paragraph>
              Here's what's happening with your business today.
            </Paragraph>
          </Card.Content>
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {statsData.map((stat, index) => (
            <Card key={index} style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <View style={styles.statHeader}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text
                    style={[
                      styles.statChange,
                      { color: getChangeColor(stat.changeType) },
                    ]}
                  >
                    {stat.change}
                  </Text>
                </View>
                <Text style={styles.statTitle}>{stat.title}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Recent Activities */}
        <Card style={styles.activitiesCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Recent Activities</Title>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <Text style={styles.activityIconText}>
                    {getActivityIcon(activity.type)}
                  </Text>
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityDescription}>
                    {activity.description}
                  </Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
            <Button
              mode="outlined"
              style={styles.viewAllButton}
              onPress={() => {
                // Navigate to activities screen
              }}
            >
              View All Activities
            </Button>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Card style={styles.quickActionsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Quick Actions</Title>
            <View style={styles.quickActionsGrid}>
              <Button
                mode="contained"
                style={styles.quickActionButton}
                onPress={() => {
                  // Navigate to add customer
                }}
              >
                Add Customer
              </Button>
              <Button
                mode="outlined"
                style={styles.quickActionButton}
                onPress={() => {
                  // Navigate to add user
                }}
              >
                Add User
              </Button>
              <Button
                mode="outlined"
                style={styles.quickActionButton}
                onPress={() => {
                  // Navigate to reports
                }}
              >
                View Reports
              </Button>
              <Button
                mode="outlined"
                style={styles.quickActionButton}
                onPress={() => {
                  // Navigate to settings
                }}
              >
                Settings
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  welcomeCard: {
    marginBottom: 20,
    elevation: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    marginBottom: 12,
    elevation: 2,
  },
  statContent: {
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
  },
  activitiesCard: {
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    marginBottom: 16,
    fontSize: 18,
    fontWeight: 'bold',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityIconText: {
    fontSize: 18,
    color: '#1976d2',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
  },
  viewAllButton: {
    marginTop: 16,
  },
  quickActionsCard: {
    marginBottom: 20,
    elevation: 2,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: '48%',
    marginBottom: 12,
  },
});

export default DashboardScreen;
