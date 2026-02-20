import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  GestureResponderEvent,
} from 'react-native';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { getSoundById } from '../data/sounds';
import AUDIO_ASSETS from '../data/audioAssets';
import { Colors } from '../theme/colors';
import { SoundCategory, Difficulty } from '../data/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SoundDetail'>;

const CATEGORY_COLORS: Record<SoundCategory, string> = {
  heart: Colors.heart,
  lung: Colors.lung,
  bowel: Colors.bowel,
  vascular: Colors.vascular,
};

const CATEGORY_BG: Record<SoundCategory, string> = {
  heart: Colors.heartLight,
  lung: Colors.lungLight,
  bowel: Colors.bowelLight,
  vascular: Colors.vascularLight,
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  beginner: Colors.normal,
  intermediate: Colors.borderline,
  advanced: Colors.abnormal,
};

function formatTime(ms: number): string {
  const secs = Math.floor(ms / 1000);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function clinicalText(isNormal: boolean, category: string, subcategory: string): string {
  if (isNormal) {
    return `This is a normal ${category} finding. ${subcategory} sounds are expected during routine auscultation and indicate healthy function.`;
  }
  return `This is an abnormal ${category} finding. ${subcategory} may indicate underlying pathology and warrants further clinical evaluation.`;
}

function InfoSection({
  title,
  content,
  icon,
}: {
  title: string;
  content: string;
  icon?: string;
}) {
  return (
    <View style={styles.infoSection}>
      <Text style={styles.infoTitle}>
        {icon ? `${icon}  ` : ''}
        {title}
      </Text>
      <Text style={styles.infoContent}>{content}</Text>
    </View>
  );
}

export default function SoundDetailScreen({ route }: Props) {
  const sound = getSoundById(route.params.soundId);
  const soundObj = useRef<Audio.Sound | null>(null);
  const barWidthRef = useRef(0);
  const durationRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!sound) return;

    let isMounted = true;

    const load = async () => {
      try {
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        const assetSource = AUDIO_ASSETS[sound.audioFile];
        if (assetSource === undefined) return;

        const { sound: s } = await Audio.Sound.createAsync(assetSource, {
          shouldPlay: false,
        });

        if (!isMounted) {
          await s.unloadAsync();
          return;
        }

        soundObj.current = s;

        s.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
          if (!status.isLoaded) return;
          setIsPlaying(status.isPlaying);
          setPositionMs(status.positionMillis);
          const dur = status.durationMillis ?? 0;
          durationRef.current = dur;
          setDurationMs(dur);
          if (status.didJustFinish) {
            setIsPlaying(false);
            setPositionMs(0);
          }
        });

        setIsLoaded(true);
      } catch {
        // Placeholder audio files may fail — show error state
        if (isMounted) setLoadError(true);
      }
    };

    load();

    return () => {
      isMounted = false;
      soundObj.current?.unloadAsync();
      soundObj.current = null;
    };
  }, [sound]);

  const togglePlayPause = useCallback(async () => {
    if (!soundObj.current) return;
    if (isPlaying) {
      await soundObj.current.pauseAsync();
    } else {
      await soundObj.current.playAsync();
    }
  }, [isPlaying]);

  const handleSeekTouch = useCallback(
    async (e: GestureResponderEvent) => {
      if (!barWidthRef.current || !durationRef.current || !soundObj.current) return;
      const ratio = Math.max(0, Math.min(1, e.nativeEvent.locationX / barWidthRef.current));
      await soundObj.current.setPositionAsync(ratio * durationRef.current);
    },
    [],
  );

  if (!sound) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Sound not found.</Text>
      </View>
    );
  }

  const progress = durationMs > 0 ? positionMs / durationMs : 0;
  const catColor = CATEGORY_COLORS[sound.category];
  const catBg = CATEGORY_BG[sound.category];
  const progressPercent = `${Math.round(progress * 100)}%` as const;

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
      {/* Badge row */}
      <View style={styles.badgeRow}>
        <View style={[styles.badge, { backgroundColor: catBg }]}>
          <Text style={[styles.badgeText, { color: catColor }]}>
            {sound.category.charAt(0).toUpperCase() + sound.category.slice(1)}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: Colors.border }]}>
          <Text style={[styles.badgeText, { color: DIFFICULTY_COLORS[sound.difficulty] }]}>
            {sound.difficulty.charAt(0).toUpperCase() + sound.difficulty.slice(1)}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: sound.isNormal ? Colors.normalLight : Colors.abnormalLight,
            },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: sound.isNormal ? Colors.normal : Colors.abnormal },
            ]}
          >
            {sound.isNormal ? 'Normal' : 'Abnormal'}
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{sound.name}</Text>
      <Text style={styles.subcategory}>{sound.subcategory}</Text>

      {/* Audio player card */}
      <View style={styles.playerCard}>
        <Text style={styles.playerLabel}>Audio Player</Text>

        {/* Progress bar */}
        <View
          style={styles.progressTrack}
          onLayout={(e) => {
            barWidthRef.current = e.nativeEvent.layout.width;
          }}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderGrant={handleSeekTouch}
          onResponderMove={handleSeekTouch}
        >
          <View style={[styles.progressFill, { width: progressPercent, backgroundColor: catColor }]} />
        </View>

        {/* Time labels */}
        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{formatTime(positionMs)}</Text>
          <Text style={styles.timeText}>
            {durationMs > 0 ? formatTime(durationMs) : '--:--'}
          </Text>
        </View>

        {/* Play / Pause button */}
        <TouchableOpacity
          style={[styles.playButton, { backgroundColor: catColor }]}
          onPress={togglePlayPause}
          activeOpacity={0.8}
          disabled={!isLoaded}
        >
          <Text style={styles.playButtonText}>{isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>

        {!isLoaded && !loadError && (
          <Text style={styles.statusText}>Loading audio...</Text>
        )}
        {loadError && (
          <Text style={styles.statusText}>
            Audio unavailable — placeholder file
          </Text>
        )}
      </View>

      {/* Info sections */}
      <InfoSection title="Description" content={sound.description} />
      <InfoSection
        title="Body Placement"
        icon="📍"
        content={sound.bodyPlacement}
      />
      <InfoSection
        title="Recommended Chest Piece"
        icon="🔊"
        content={`Use the ${sound.chestPiece} of the stethoscope${
          sound.chestPiece === 'bell'
            ? ' — best for low-frequency sounds'
            : ' — best for high-frequency sounds'
        }.`}
      />
      <InfoSection
        title="Clinical Significance"
        content={clinicalText(sound.isNormal, sound.category, sound.subcategory)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: Colors.abnormal,
  },

  // Header
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  subcategory: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 24,
  },

  // Player
  playerCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  playerLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  timeText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonText: {
    fontSize: 24,
    color: Colors.surface,
  },
  statusText: {
    marginTop: 12,
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },

  // Info sections
  infoSection: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  infoContent: {
    fontSize: 15,
    color: Colors.text,
    lineHeight: 22,
  },
});
