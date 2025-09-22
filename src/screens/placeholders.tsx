import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

// Placeholder screens for Shopper
export const ShopperRequestsScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Requests</Text>
    <Text>Shopper requests screen - to be implemented</Text>
  </View>
);

export const ShopperOrdersScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Orders</Text>
    <Text>Shopper orders screen - to be implemented</Text>
  </View>
);

// Placeholder screens for Merchant
export const MerchantHomeScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Merchant Dashboard</Text>
    <Text>Merchant home screen - to be implemented</Text>
  </View>
);

export const MerchantBidsScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Bids</Text>
    <Text>Merchant bids screen - to be implemented</Text>
  </View>
);

export const MerchantOrdersScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Orders to Fulfill</Text>
    <Text>Merchant orders screen - to be implemented</Text>
  </View>
);

// Placeholder screens for Courier
export const CourierHomeScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Available Deliveries</Text>
    <Text>Courier home screen - to be implemented</Text>
  </View>
);

export const CourierDeliveriesScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Deliveries</Text>
    <Text>Courier deliveries screen - to be implemented</Text>
  </View>
);

// Common screens
export const ProfileScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Profile</Text>
    <Text>Profile screen - to be implemented</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});