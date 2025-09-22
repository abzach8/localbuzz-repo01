import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

const OrderConfirmedScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Confirmed</Text>
      <Text style={styles.subtitle}>Order confirmation screen - Coming soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.secondary,
    textAlign: 'center',
  },
});

export default OrderConfirmedScreen;