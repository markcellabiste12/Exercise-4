import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome to Expo Web Counter!</Text>

      <Text
        style={{
          fontSize: 36,
          marginBottom: 20,
          color: count % 2 === 0 ? 'blue' : 'red',
        }}
      >
        Count: {count}
      </Text>

      <View style={styles.buttonRow}>
        <Button title="Increase" onPress={() => setCount(count + 1)} />
        <Button title="Decrease" onPress={() => setCount(count - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  welcome: {
    fontSize: 24,
    marginBottom: 40,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10, 
  },
});