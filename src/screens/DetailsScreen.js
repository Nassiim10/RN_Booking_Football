import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/theme';

export default function DetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DetailsScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  title: { fontSize: 20, color: colors.text },
});
