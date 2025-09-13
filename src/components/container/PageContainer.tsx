import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Text } from 'react-native-paper';

type Props = {
  description?: string;
  children: React.ReactNode;
  title?: string;
  scrollable?: boolean;
};

const PageContainer: React.FC<Props> = ({ 
  title, 
  description, 
  children, 
  scrollable = true 
}) => {
  const content = (
    <View style={styles.container}>
      {title && (
        <Text variant="headlineMedium" style={styles.title}>
          {title}
        </Text>
      )}
      {description && (
        <Text variant="bodyMedium" style={styles.description}>
          {description}
        </Text>
      )}
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );

  if (scrollable) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {content}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  description: {
    marginBottom: 16,
    color: '#666',
    lineHeight: 20,
  },
  content: {
    flex: 1,
  },
});

export default PageContainer;
