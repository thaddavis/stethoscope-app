import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { sounds } from '../data/sounds';
import { Sound, SoundCategory } from '../data/types';
import { Colors } from '../theme/colors';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

type FilterOption = 'all' | SoundCategory;

const FILTERS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'heart', label: 'Heart' },
  { key: 'lung', label: 'Lung' },
  { key: 'bowel', label: 'Bowel' },
  { key: 'vascular', label: 'Vascular' },
];

const CATEGORY_COLORS: Record<SoundCategory, { bg: string; text: string }> = {
  heart: { bg: Colors.heartLight, text: Colors.heart },
  lung: { bg: Colors.lungLight, text: Colors.lung },
  bowel: { bg: Colors.bowelLight, text: Colors.bowel },
  vascular: { bg: Colors.vascularLight, text: Colors.vascular },
};

const DIFFICULTY_COLORS: Record<string, { bg: string; text: string }> = {
  beginner: { bg: '#E8F5E9', text: '#2E7D32' },
  intermediate: { bg: '#FFF3E0', text: '#E65100' },
  advanced: { bg: '#FCE4EC', text: '#880E4F' },
};

function SoundCard({
  sound,
  onPress,
}: {
  sound: Sound;
  onPress: () => void;
}) {
  const catColor = CATEGORY_COLORS[sound.category];
  const diffColor = DIFFICULTY_COLORS[sound.difficulty];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardName} numberOfLines={1}>
          {sound.name}
        </Text>
        <View
          style={[
            styles.normalBadge,
            { backgroundColor: sound.isNormal ? Colors.normalLight : Colors.abnormalLight },
          ]}
        >
          <Text
            style={[
              styles.normalBadgeText,
              { color: sound.isNormal ? Colors.normal : Colors.abnormal },
            ]}
          >
            {sound.isNormal ? 'Normal' : 'Abnormal'}
          </Text>
        </View>
      </View>
      <View style={styles.cardBadges}>
        <View style={[styles.badge, { backgroundColor: catColor.bg }]}>
          <Text style={[styles.badgeText, { color: catColor.text }]}>
            {sound.category.charAt(0).toUpperCase() + sound.category.slice(1)}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: diffColor.bg }]}>
          <Text style={[styles.badgeText, { color: diffColor.text }]}>
            {sound.difficulty.charAt(0).toUpperCase() + sound.difficulty.slice(1)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function ListenScreen() {
  const navigation = useNavigation<NavProp>();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredSounds =
    activeFilter === 'all'
      ? sounds
      : sounds.filter((s) => s.category === activeFilter);

  return (
    <View style={styles.container}>
      {/* Category filter bar */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            const catColor =
              f.key !== 'all' ? CATEGORY_COLORS[f.key as SoundCategory] : null;
            return (
              <TouchableOpacity
                key={f.key}
                style={[
                  styles.filterChip,
                  isActive && {
                    backgroundColor: catColor ? catColor.bg : Colors.primaryLight,
                    borderColor: catColor ? catColor.text : Colors.primary,
                  },
                ]}
                onPress={() => setActiveFilter(f.key)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && {
                      color: catColor ? catColor.text : Colors.primary,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Sound list */}
      <FlatList
        data={filteredSounds}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <SoundCard
            sound={item}
            onPress={() => navigation.navigate('SoundDetail', { soundId: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No sounds in this category.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  filterContainer: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterScroll: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  filterText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
    marginRight: 8,
  },
  normalBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  normalBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardBadges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textMuted,
    marginTop: 32,
    fontSize: 15,
  },
});
