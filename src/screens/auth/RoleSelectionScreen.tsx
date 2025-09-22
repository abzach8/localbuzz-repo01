import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const RoleSelectionScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Role Selection Screen</Text>
      <Text>Role selection will be integrated into registration</Text>
    </View>
  );
};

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

export default RoleSelectionScreen;