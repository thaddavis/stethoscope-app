import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { getSoundById } from '../data/sounds';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'SoundDetail'>;

export default function SoundDetailScreen({ route }: Props) {
  const sound = getSoundById(route.params.soundId);

  if (!sound) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Sound not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{sound.name}</Text>
      <Text style={styles.subtitle}>Audio player coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.abnormal,
  },
});
