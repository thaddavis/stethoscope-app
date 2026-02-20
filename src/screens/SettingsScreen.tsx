import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Colors } from '../theme/colors';

export default function SettingsScreen() {
  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            // Progress reset will be implemented in US-011
            Alert.alert('Progress Reset', 'Your progress has been reset.');
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>App Settings</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>About</Text>
        <Text style={styles.cardText}>Stethoscope Learning App</Text>
        <Text style={styles.cardSubtext}>Version 1.0.0</Text>
        <Text style={styles.cardSubtext}>
          A comprehensive tool for medical students learning auscultation skills.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Progress</Text>
        <TouchableOpacity style={styles.dangerButton} onPress={handleResetProgress}>
          <Text style={styles.dangerButtonText}>Reset All Progress</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
    marginTop: 8,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: Colors.text,
    marginBottom: 4,
  },
  cardSubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  dangerButton: {
    backgroundColor: Colors.abnormal,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  dangerButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
