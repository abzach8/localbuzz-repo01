import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
const DeliveriesScreen: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Deliveries</Text>
    <Text>Courier deliveries screen - to be implemented</Text>
  </View>
);
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
export default DeliveriesScreen;