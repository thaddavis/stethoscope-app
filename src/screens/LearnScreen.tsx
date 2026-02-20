import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { MODULES } from '../data/modules';
import { useModuleProgress } from '../hooks/useModuleProgress';
import { Colors } from '../theme/colors';

type LearnNav = NativeStackNavigationProp<RootStackParamList>;

export default function LearnScreen() {
  const navigation = useNavigation<LearnNav>();
  const { isComplete, loading } = useModuleProgress();

  const completedCount = MODULES.filter((m) => isComplete(m.id)).length;

  return (
    <View style={styles.container}>
      {/* Progress header */}
      <View style={styles.progressHeader}>
        <Text style={styles.progressText}>
          {completedCount} / {MODULES.length} modules completed
        </Text>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${(completedCount / MODULES.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <FlatList
        data={MODULES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => {
          const completed = isComplete(item.id);
          return (
            <TouchableOpacity
              style={[styles.moduleCard, completed && styles.moduleCardCompleted]}
              onPress={() =>
                navigation.navigate('ModuleDetail', { moduleId: item.id })
              }
              activeOpacity={0.7}
              disabled={loading}
            >
              <View style={[styles.moduleIndex, completed && styles.moduleIndexCompleted]}>
                {completed ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : (
                  <Text style={styles.indexText}>{index + 1}</Text>
                )}
              </View>
              <View style={styles.moduleContent}>
                <Text style={[styles.moduleTitle, completed && styles.moduleTitleCompleted]}>
                  {item.title}
                </Text>
                <Text style={styles.moduleSummary}>{item.summary}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  progressHeader: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  progressText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 6,
    fontWeight: '500',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  list: {
    padding: 12,
    gap: 8,
  },
  moduleCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  moduleCardCompleted: {
    borderColor: Colors.normal,
    backgroundColor: Colors.normalLight,
  },
  moduleIndex: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  moduleIndexCompleted: {
    backgroundColor: Colors.normalLight,
  },
  indexText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
  checkmark: {
    fontSize: 18,
    color: Colors.normal,
    fontWeight: '700',
  },
  moduleContent: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  moduleTitleCompleted: {
    color: Colors.normal,
  },
  moduleSummary: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  chevron: {
    fontSize: 22,
    color: Colors.textMuted,
    fontWeight: '300',
  },
});
