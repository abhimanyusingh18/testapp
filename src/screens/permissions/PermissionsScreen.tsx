import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Title, Paragraph } from 'react-native-paper';
import PageContainer from '../../components/container/PageContainer';

const PermissionsScreen: React.FC = () => {
  return (
    <PageContainer title="Permissions" description="Manage user permissions and roles">
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Permissions Management</Title>
            <Paragraph>
              This screen will contain permission management functionality including:
              - Role-based access control (RBAC)
              - Permission assignment
              - User role management
              - Permission matrix view
            </Paragraph>
          </Card.Content>
        </Card>
      </View>
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    elevation: 2,
  },
});

export default PermissionsScreen;
