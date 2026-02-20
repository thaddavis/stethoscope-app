import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { getModuleById } from '../data/modules';
import { useModuleProgress } from '../hooks/useModuleProgress';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'ModuleDetail'>;

export default function ModuleDetailScreen({ route, navigation }: Props) {
  const { moduleId } = route.params;
  const module = getModuleById(moduleId);
  const { isComplete, markComplete, markIncomplete } = useModuleProgress();

  if (!module) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Module not found.</Text>
      </View>
    );
  }

  const completed = isComplete(moduleId);

  const handleToggleComplete = () => {
    if (completed) {
      markIncomplete(moduleId);
    } else {
      markComplete(moduleId);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Diagram placeholder */}
        <View style={styles.diagram}>
          <Text style={styles.diagramIcon}>🩺</Text>
          <Text style={styles.diagramLabel}>{module.diagramLabel}</Text>
        </View>

        {/* Content */}
        <View style={styles.contentCard}>
          <Text style={styles.contentText}>{module.content}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.completeButton, completed && styles.completedButton]}
            onPress={handleToggleComplete}
            activeOpacity={0.8}
          >
            <Text style={styles.completeButtonIcon}>
              {completed ? '✓' : '○'}
            </Text>
            <Text style={styles.completeButtonText}>
              {completed ? 'Completed' : 'Mark as Complete'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  diagram: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  diagramIcon: {
    fontSize: 56,
    marginBottom: 8,
  },
  diagramLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  contentCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  contentText: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.text,
  },
  buttonContainer: {
    marginBottom: 8,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  completedButton: {
    backgroundColor: Colors.normal,
  },
  completeButtonIcon: {
    fontSize: 20,
    color: Colors.surface,
    fontWeight: '700',
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.surface,
  },
});
