import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Title, Paragraph } from 'react-native-paper';
import PageContainer from '../../components/container/PageContainer';

const CustomersScreen: React.FC = () => {
  return (
    <PageContainer title="Customers" description="Manage customer data">
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Customers Management</Title>
            <Paragraph>
              This screen will contain customer management functionality including:
              - Customer list with search and filters
              - Add/Edit customer details
              - Customer activity tracking
              - Application management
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

export default CustomersScreen;
