import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Audio } from 'expo-av';
import { Colors } from '../theme/colors';
import { sounds } from '../data/sounds';
import AUDIO_ASSETS from '../data/audioAssets';
import { Sound, SoundCategory } from '../data/types';

const QUIZ_LENGTH = 10;
const CATEGORIES: SoundCategory[] = ['heart', 'lung', 'bowel', 'vascular'];

const CATEGORY_LABELS: Record<SoundCategory, string> = {
  heart: 'Heart',
  lung: 'Lung',
  bowel: 'Bowel',
  vascular: 'Vascular',
};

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

const CATEGORY_EMOJI: Record<SoundCategory, string> = {
  heart: '❤️',
  lung: '🫁',
  bowel: '🫙',
  vascular: '🩸',
};

type QuizDifficulty = 'beginner' | 'intermediate' | 'advanced';

type AdvancedOption = {
  soundId: string;
  soundName: string;
  clinicalSignificance: string;
  nextStep: string;
};

type QuizQuestion = {
  sound: Sound;
  nameOptions: Sound[];
  advOptions: AdvancedOption[];
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Clinical data helpers ─────────────────────────────────────────────────────

const CLINICAL_SIGNIFICANCE: Record<string, string> = {
  'heart-s3-gallop':
    'Indicates volume overload; associated with heart failure and dilated cardiomyopathy',
  'heart-s4-gallop':
    'Indicates stiff, non-compliant ventricle; associated with hypertension and left ventricular hypertrophy',
  'heart-aortic-stenosis':
    'Outflow obstruction; can cause syncope, angina, and progressive heart failure',
  'heart-mitral-regurgitation':
    'Volume overload from mitral valve backflow; can lead to left atrial enlargement and pulmonary hypertension',
  'heart-aortic-regurgitation':
    'Aortic insufficiency causing volume overload; presents with wide pulse pressure and bounding pulses',
  'heart-mitral-valve-prolapse':
    'Systolic backflow of blood; usually benign but may progress to significant mitral regurgitation',
  'heart-pericardial-friction-rub':
    'Pericardial inflammation causing friction between inflamed layers; requires urgent evaluation',
  'heart-innocent-murmur':
    'Benign turbulent flow without structural abnormality; common in children and young athletes',
  'lung-bronchial':
    'Tracheal sounds heard peripherally indicate consolidation or pleural effusion',
  'lung-crackles-fine':
    'Alveolar fluid or fibrosis; associated with pulmonary edema, interstitial lung disease, or early pneumonia',
  'lung-crackles-coarse':
    'Secretions in larger airways; associated with COPD, bronchiectasis, or resolving pneumonia',
  'lung-wheezes':
    'Narrowed airway lumen causing turbulent flow; associated with asthma, bronchospasm, or COPD',
  'lung-rhonchi':
    'Mucus in large airways obstructing airflow; associated with bronchitis, COPD, or aspiration',
  'lung-stridor':
    'Partial upper airway obstruction; may indicate croup, epiglottitis, or foreign body — often urgent',
  'lung-pleural-friction-rub':
    'Inflamed pleural surfaces rubbing together; associated with pleuritis, pulmonary embolism, or pneumonia',
  'lung-diminished-absent':
    'Absent airflow transmission; associated with pleural effusion, pneumothorax, or consolidation',
  'bowel-hyperactive':
    'Increased bowel motility; associated with gastroenteritis, diarrhea, or early mechanical obstruction',
  'bowel-hypoactive':
    'Decreased bowel motility; associated with paralytic ileus, post-operative state, or peritonitis',
  'bowel-obstruction':
    'Peristalsis against mechanical obstruction creating high-pitched rushes; may require surgical intervention',
  'vascular-carotid-bruit':
    'Turbulent flow from carotid artery stenosis; significant risk factor for stroke',
  'vascular-renal-bruit':
    'Turbulent flow from renal artery stenosis; consider in patients with resistant hypertension',
  'vascular-femoral-bruit':
    'Peripheral arterial disease causing turbulent flow; indicates lower extremity ischemia',
  'vascular-av-fistula':
    'Abnormal arteriovenous connection causing continuous turbulent flow; can cause high-output heart failure',
};

const NEXT_STEPS: Record<string, string> = {
  'heart-s3-gallop': 'Echocardiogram; BNP level; diuretics if heart failure confirmed',
  'heart-s4-gallop':
    'Echocardiogram; evaluate for left ventricular hypertrophy; blood pressure management',
  'heart-aortic-stenosis':
    'Echocardiogram; cardiology referral; consider valve replacement when symptomatic',
  'heart-mitral-regurgitation':
    'Echocardiogram; cardiology referral; serial monitoring or surgical repair',
  'heart-aortic-regurgitation':
    'Echocardiogram; serial monitoring; cardiology referral for surgical timing',
  'heart-mitral-valve-prolapse':
    'Echocardiogram; annual monitoring for progressive regurgitation',
  'heart-pericardial-friction-rub':
    'Urgent ECG; echocardiogram; inflammatory markers (CRP, ESR); anti-inflammatory treatment',
  'heart-innocent-murmur': 'Reassure patient; no further workup if clinically benign',
  'lung-bronchial': 'Chest X-ray; sputum culture; antibiotics for pneumonia; drainage if effusion present',
  'lung-crackles-fine':
    'Chest X-ray; BNP; consider echocardiogram for cardiac cause or PFTs for ILD',
  'lung-crackles-coarse':
    'Chest X-ray; sputum culture; chest physiotherapy and mucolytics',
  'lung-wheezes':
    'Bronchodilator therapy; spirometry; evaluate for asthma or COPD; consider inhaled corticosteroids',
  'lung-rhonchi': 'Chest physiotherapy; mucolytics; treat underlying infection; encourage coughing',
  'lung-stridor': 'Immediate airway assessment; ENT or anesthesia evaluation; consider corticosteroids for croup',
  'lung-pleural-friction-rub':
    'Chest X-ray; CT chest; treat underlying cause; thoracentesis if effusion present',
  'lung-diminished-absent':
    'Urgent chest X-ray; CT chest; needle decompression if tension pneumothorax suspected',
  'bowel-hyperactive': 'Assess hydration status; stool studies; supportive care; investigate underlying cause',
  'bowel-hypoactive': 'Bowel rest; NG tube decompression; treat underlying cause; mobilise patient',
  'bowel-obstruction': 'Urgent plain abdominal X-ray; CT abdomen; surgical consultation',
  'vascular-carotid-bruit':
    'Carotid duplex ultrasound; antiplatelet therapy; cardiovascular risk reduction',
  'vascular-renal-bruit':
    'Renal artery duplex ultrasound; ACE inhibitor consideration; vascular surgery referral',
  'vascular-femoral-bruit':
    'Ankle-brachial index (ABI) measurement; vascular surgery referral; lifestyle modification',
  'vascular-av-fistula': 'Duplex ultrasound; vascular surgery evaluation; consider closure if symptomatic',
};

function getClinicalSignificance(sound: Sound): string {
  if (sound.isNormal) return 'Normal finding — no pathological significance';
  return (
    CLINICAL_SIGNIFICANCE[sound.id] ??
    `Abnormal ${sound.category} finding requiring clinical evaluation`
  );
}

function getNextStep(sound: Sound): string {
  if (sound.isNormal) return 'Reassure the patient; no further workup required';
  return (
    NEXT_STEPS[sound.id] ??
    `Specialist referral and further evaluation for ${sound.category} pathology`
  );
}

function generateNameOptions(correct: Sound, all: Sound[]): Sound[] {
  const others = shuffle(all.filter((s) => s.id !== correct.id));
  return shuffle([correct, ...others.slice(0, 3)]);
}

function generateAdvancedOptions(correct: Sound, all: Sound[]): AdvancedOption[] {
  const others = shuffle(all.filter((s) => s.id !== correct.id));
  const pool = [correct, ...others.slice(0, 3)];
  return shuffle(
    pool.map((s) => ({
      soundId: s.id,
      soundName: s.name,
      clinicalSignificance: getClinicalSignificance(s),
      nextStep: getNextStep(s),
    })),
  );
}

function generateQuestions(): QuizQuestion[] {
  return shuffle(sounds)
    .slice(0, QUIZ_LENGTH)
    .map((s) => ({
      sound: s,
      nameOptions: generateNameOptions(s, sounds),
      advOptions: generateAdvancedOptions(s, sounds),
    }));
}

type QuizPhase = 'selection' | 'quiz' | 'summary';
type AudioState = 'loading' | 'ready' | 'playing' | 'error';

// ── Selection Screen ──────────────────────────────────────────────────────────

function SelectionScreen({ onStart }: { onStart: (difficulty: QuizDifficulty) => void }) {
  return (
    <ScrollView
      style={selStyles.scroll}
      contentContainerStyle={selStyles.container}
    >
      <Text style={selStyles.header}>🎧 Quiz</Text>
      <Text style={selStyles.subtitle}>
        Test your ability to identify auscultation sounds by ear.
      </Text>

      <Text style={selStyles.sectionLabel}>SELECT DIFFICULTY</Text>

      {/* Beginner */}
      <TouchableOpacity
        style={selStyles.diffCard}
        onPress={() => onStart('beginner')}
        activeOpacity={0.8}
      >
        <View style={[selStyles.diffIconBg, { backgroundColor: Colors.normalLight }]}>
          <Text style={selStyles.diffIcon}>🟢</Text>
        </View>
        <View style={selStyles.diffText}>
          <Text style={selStyles.diffTitle}>Beginner</Text>
          <Text style={selStyles.diffDesc}>
            Identify the body system (Heart, Lung, Bowel, or Vascular)
          </Text>
          <View style={[selStyles.diffBadge, { backgroundColor: Colors.normalLight }]}>
            <Text style={[selStyles.diffBadgeText, { color: Colors.normal }]}>
              10 questions · Category identification
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Intermediate */}
      <TouchableOpacity
        style={selStyles.diffCard}
        onPress={() => onStart('intermediate')}
        activeOpacity={0.8}
      >
        <View style={[selStyles.diffIconBg, { backgroundColor: Colors.borderlineLight }]}>
          <Text style={selStyles.diffIcon}>🟡</Text>
        </View>
        <View style={selStyles.diffText}>
          <Text style={selStyles.diffTitle}>Intermediate</Text>
          <Text style={selStyles.diffDesc}>
            Identify the specific sound name from 4 options
          </Text>
          <View style={[selStyles.diffBadge, { backgroundColor: Colors.borderlineLight }]}>
            <Text style={[selStyles.diffBadgeText, { color: Colors.borderline }]}>
              10 questions · Sound identification
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Advanced */}
      <TouchableOpacity
        style={[selStyles.diffCard, { borderColor: Colors.abnormal }]}
        onPress={() => onStart('advanced')}
        activeOpacity={0.8}
      >
        <View style={[selStyles.diffIconBg, { backgroundColor: Colors.abnormalLight }]}>
          <Text style={selStyles.diffIcon}>🔴</Text>
        </View>
        <View style={selStyles.diffText}>
          <Text style={selStyles.diffTitle}>Advanced</Text>
          <Text style={selStyles.diffDesc}>
            Identify sound + clinical significance + recommended next step
          </Text>
          <View style={[selStyles.diffBadge, { backgroundColor: Colors.abnormalLight }]}>
            <Text style={[selStyles.diffBadgeText, { color: Colors.abnormal }]}>
              10 questions · Clinical reasoning
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const selStyles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 20, paddingBottom: 40 },
  header: { fontSize: 28, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 28,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  diffCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  diffIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  diffIcon: { fontSize: 22 },
  diffText: { flex: 1 },
  diffTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  diffDesc: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18, marginBottom: 8 },
  diffBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  diffBadgeText: { fontSize: 11, fontWeight: '600' },
});

// ── Summary Screen ────────────────────────────────────────────────────────────

function SummaryScreen({
  score,
  total,
  difficulty,
  onRetry,
  onBack,
}: {
  score: number;
  total: number;
  difficulty: QuizDifficulty;
  onRetry: () => void;
  onBack: () => void;
}) {
  const pct = Math.round((score / total) * 100);
  const grade =
    pct >= 90
      ? { label: 'Excellent!', color: Colors.normal, emoji: '🏆' }
      : pct >= 70
        ? { label: 'Good job!', color: Colors.primary, emoji: '👍' }
        : pct >= 50
          ? { label: 'Keep practicing', color: Colors.borderline, emoji: '📚' }
          : { label: 'Needs work', color: Colors.abnormal, emoji: '💪' };

  const diffLabel =
    difficulty === 'beginner'
      ? 'Beginner'
      : difficulty === 'intermediate'
        ? 'Intermediate'
        : 'Advanced';

  return (
    <ScrollView
      style={sumStyles.scroll}
      contentContainerStyle={sumStyles.container}
    >
      <Text style={sumStyles.emoji}>{grade.emoji}</Text>
      <Text style={sumStyles.title}>Quiz Complete!</Text>
      <Text style={sumStyles.diffLabel}>{diffLabel} Mode</Text>
      <Text style={[sumStyles.grade, { color: grade.color }]}>{grade.label}</Text>

      <View style={sumStyles.scoreCard}>
        <View style={sumStyles.scoreRow}>
          <View style={sumStyles.scoreItem}>
            <Text style={[sumStyles.scoreNum, { color: Colors.normal }]}>{score}</Text>
            <Text style={sumStyles.scoreLabel}>Correct</Text>
          </View>
          <View style={[sumStyles.scoreDivider]} />
          <View style={sumStyles.scoreItem}>
            <Text style={[sumStyles.scoreNum, { color: Colors.abnormal }]}>
              {total - score}
            </Text>
            <Text style={sumStyles.scoreLabel}>Incorrect</Text>
          </View>
          <View style={sumStyles.scoreDivider} />
          <View style={sumStyles.scoreItem}>
            <Text style={[sumStyles.scoreNum, { color: Colors.primary }]}>{pct}%</Text>
            <Text style={sumStyles.scoreLabel}>Accuracy</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={sumStyles.primaryBtn} onPress={onRetry} activeOpacity={0.8}>
        <Text style={sumStyles.primaryBtnText}>Try Again</Text>
      </TouchableOpacity>
      <TouchableOpacity style={sumStyles.secondaryBtn} onPress={onBack} activeOpacity={0.8}>
        <Text style={sumStyles.secondaryBtnText}>Back to Difficulty Selection</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const sumStyles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 24, paddingTop: 48, alignItems: 'center', paddingBottom: 40 },
  emoji: { fontSize: 56, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  diffLabel: { fontSize: 14, color: Colors.textMuted, fontWeight: '600', marginBottom: 8 },
  grade: { fontSize: 18, fontWeight: '600', marginBottom: 32 },
  scoreCard: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  scoreItem: { alignItems: 'center' },
  scoreNum: { fontSize: 36, fontWeight: '800', marginBottom: 4 },
  scoreLabel: { fontSize: 13, color: Colors.textSecondary, fontWeight: '500' },
  scoreDivider: { width: 1, height: 48, backgroundColor: Colors.border },
  primaryBtn: {
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: { color: Colors.surface, fontSize: 16, fontWeight: '700' },
  secondaryBtn: {
    width: '100%',
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryBtnText: { color: Colors.textSecondary, fontSize: 15, fontWeight: '600' },
});

// ── Main Quiz Screen ──────────────────────────────────────────────────────────

export default function QuizScreen() {
  const [phase, setPhase] = useState<QuizPhase>('selection');
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('beginner');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const soundRef = useRef<Audio.Sound | null>(null);
  const [audioState, setAudioState] = useState<AudioState>('loading');

  // Load (and auto-play) audio whenever question changes
  useEffect(() => {
    if (phase !== 'quiz' || questions.length === 0) return;

    let mounted = true;
    const q = questions[currentIndex].sound;

    const loadAudio = async () => {
      if (soundRef.current) {
        await soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
      }
      if (!mounted) return;

      setAudioState('loading');

      const asset = AUDIO_ASSETS[q.audioFile];
      if (asset === undefined) {
        setAudioState('error');
        return;
      }

      try {
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        const { sound } = await Audio.Sound.createAsync(asset, { shouldPlay: true });
        if (!mounted) {
          sound.unloadAsync();
          return;
        }
        soundRef.current = sound;
        setAudioState('playing');
        sound.setOnPlaybackStatusUpdate((status) => {
          if (!status.isLoaded) return;
          if (status.isPlaying) {
            setAudioState('playing');
          } else if (status.didJustFinish) {
            setAudioState('ready');
          } else {
            setAudioState('ready');
          }
        });
      } catch {
        if (mounted) setAudioState('error');
      }
    };

    loadAudio();

    return () => {
      mounted = false;
    };
  }, [phase, currentIndex, questions]);

  // Unload audio on unmount
  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync().catch(() => {});
    };
  }, []);

  const togglePlayPause = useCallback(async () => {
    if (!soundRef.current) return;
    if (audioState === 'playing') {
      await soundRef.current.pauseAsync().catch(() => {});
    } else {
      await soundRef.current.playAsync().catch(() => {});
    }
  }, [audioState]);

  const replayAudio = useCallback(async () => {
    if (!soundRef.current) return;
    await soundRef.current.setPositionAsync(0).catch(() => {});
    await soundRef.current.playAsync().catch(() => {});
  }, []);

  const handleAnswer = (answer: string) => {
    if (answered || questions.length === 0) return;
    setAnswered(true);
    setSelectedAnswer(answer);
    const q = questions[currentIndex];
    const correct = difficulty === 'beginner' ? q.sound.category : q.sound.id;
    if (answer === correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    soundRef.current?.unloadAsync().catch(() => {});
    soundRef.current = null;
    if (currentIndex + 1 >= QUIZ_LENGTH) {
      setPhase('summary');
    } else {
      setAnswered(false);
      setSelectedAnswer(null);
      setCurrentIndex((i) => i + 1);
    }
  };

  const startQuiz = (diff: QuizDifficulty) => {
    soundRef.current?.unloadAsync().catch(() => {});
    soundRef.current = null;
    setDifficulty(diff);
    setQuestions(generateQuestions());
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setPhase('quiz');
  };

  const backToSelection = () => {
    soundRef.current?.unloadAsync().catch(() => {});
    soundRef.current = null;
    setPhase('selection');
  };

  if (phase === 'selection') {
    return <SelectionScreen onStart={startQuiz} />;
  }

  if (phase === 'summary') {
    return (
      <SummaryScreen
        score={score}
        total={QUIZ_LENGTH}
        difficulty={difficulty}
        onRetry={() => startQuiz(difficulty)}
        onBack={backToSelection}
      />
    );
  }

  // ── Quiz phase ──────────────────────────────────────────────────────────────
  const question = questions[currentIndex];
  const correctKey = difficulty === 'beginner' ? question.sound.category : question.sound.id;
  const isCorrect = selectedAnswer === correctKey;
  const progressPct = `${Math.round((currentIndex / QUIZ_LENGTH) * 100)}%` as const;

  const questionPrompt =
    difficulty === 'beginner'
      ? 'What type of sound is this?'
      : difficulty === 'intermediate'
        ? 'What specific sound is this?'
        : 'Identify the sound, clinical significance, and next step';

  const optionsLabel =
    difficulty === 'beginner'
      ? 'SELECT THE SOUND CATEGORY'
      : difficulty === 'intermediate'
        ? 'SELECT THE SPECIFIC SOUND'
        : 'SELECT THE BEST CLINICAL OPTION';

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressRow}>
        <Text style={styles.progressText}>
          Question {currentIndex + 1} of {QUIZ_LENGTH}
        </Text>
        <Text style={styles.scoreText}>Score: {score}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressPct }]} />
      </View>

      {/* Audio player card */}
      <View style={styles.audioCard}>
        <Text style={styles.audioCardLabel}>LISTEN & IDENTIFY</Text>
        <Text style={styles.audioCardTitle}>{questionPrompt}</Text>

        <View style={styles.audioControls}>
          <TouchableOpacity
            style={[
              styles.playBtn,
              audioState === 'playing' && styles.playBtnActive,
              (audioState === 'loading' || audioState === 'error') && styles.playBtnDisabled,
            ]}
            onPress={togglePlayPause}
            disabled={audioState === 'loading' || audioState === 'error'}
            activeOpacity={0.8}
          >
            <Text style={styles.playBtnIcon}>
              {audioState === 'loading' ? '⏳' : audioState === 'playing' ? '⏸' : '▶'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.replayBtn,
              (audioState === 'loading' || audioState === 'error') && styles.replayBtnDisabled,
            ]}
            onPress={replayAudio}
            disabled={audioState === 'loading' || audioState === 'error'}
            activeOpacity={0.8}
          >
            <Text style={styles.replayBtnText}>↺  Replay</Text>
          </TouchableOpacity>
        </View>

        {audioState === 'loading' && (
          <Text style={styles.audioStatusText}>Loading audio...</Text>
        )}
        {audioState === 'error' && (
          <Text style={[styles.audioStatusText, { color: Colors.abnormal }]}>
            Audio unavailable — placeholder file
          </Text>
        )}
      </View>

      {/* Options */}
      <Text style={styles.optionsLabel}>{optionsLabel}</Text>

      {/* Beginner: 2×2 category grid */}
      {difficulty === 'beginner' && (
        <View style={styles.optionsGrid}>
          {CATEGORIES.map((cat) => {
            const catColor = CATEGORY_COLORS[cat];
            const catBg = CATEGORY_BG[cat];
            let cardStyle: object[] = [styles.optionCard];
            let labelStyle: object[] = [styles.optionLabel];

            if (answered) {
              if (cat === question.sound.category) {
                cardStyle = [...cardStyle, styles.optionCardCorrect];
                labelStyle = [...labelStyle, styles.optionLabelCorrect];
              } else if (cat === selectedAnswer) {
                cardStyle = [...cardStyle, styles.optionCardWrong];
                labelStyle = [...labelStyle, styles.optionLabelWrong];
              } else {
                cardStyle = [...cardStyle, styles.optionCardDimmed];
              }
            } else {
              cardStyle = [...cardStyle, { borderColor: catColor, backgroundColor: catBg }];
            }

            return (
              <TouchableOpacity
                key={cat}
                style={cardStyle}
                onPress={() => handleAnswer(cat)}
                disabled={answered}
                activeOpacity={0.75}
              >
                <Text style={styles.optionEmoji}>{CATEGORY_EMOJI[cat]}</Text>
                <Text style={labelStyle}>{CATEGORY_LABELS[cat]}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Intermediate: full-width sound name cards */}
      {difficulty === 'intermediate' && (
        <View style={styles.optionsStack}>
          {question.nameOptions.map((opt) => {
            const isOptCorrect = opt.id === question.sound.id;
            const isOptSelected = selectedAnswer === opt.id;
            let cardStyle: object[] = [styles.optionCardFull];

            if (answered) {
              if (isOptCorrect) {
                cardStyle = [...cardStyle, styles.optionCardCorrect];
              } else if (isOptSelected) {
                cardStyle = [...cardStyle, styles.optionCardWrong];
              } else {
                cardStyle = [...cardStyle, styles.optionCardDimmed];
              }
            } else {
              cardStyle = [
                ...cardStyle,
                {
                  borderColor: CATEGORY_COLORS[opt.category],
                  backgroundColor: CATEGORY_BG[opt.category],
                },
              ];
            }

            return (
              <TouchableOpacity
                key={opt.id}
                style={cardStyle}
                onPress={() => handleAnswer(opt.id)}
                disabled={answered}
                activeOpacity={0.75}
              >
                <Text style={styles.optionEmoji}>{CATEGORY_EMOJI[opt.category]}</Text>
                <View style={styles.optionCardFullText}>
                  <Text style={styles.optionLabel} numberOfLines={2}>
                    {opt.name}
                  </Text>
                  <Text style={styles.optionSubLabel}>{opt.subcategory}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Advanced: full-width clinical reasoning cards */}
      {difficulty === 'advanced' && (
        <View style={styles.optionsStack}>
          {question.advOptions.map((opt) => {
            const isOptCorrect = opt.soundId === question.sound.id;
            const isOptSelected = selectedAnswer === opt.soundId;
            let cardStyle: object[] = [styles.advOptionCard];

            if (answered) {
              if (isOptCorrect) {
                cardStyle = [...cardStyle, styles.optionCardCorrect];
              } else if (isOptSelected) {
                cardStyle = [...cardStyle, styles.optionCardWrong];
              } else {
                cardStyle = [...cardStyle, styles.optionCardDimmed];
              }
            }

            return (
              <TouchableOpacity
                key={opt.soundId}
                style={cardStyle}
                onPress={() => handleAnswer(opt.soundId)}
                disabled={answered}
                activeOpacity={0.75}
              >
                <Text style={styles.advOptSoundName}>{opt.soundName}</Text>
                <Text style={styles.advOptSectionLabel}>Clinical significance:</Text>
                <Text style={styles.advOptText}>{opt.clinicalSignificance}</Text>
                <Text style={styles.advOptSectionLabel}>Next step:</Text>
                <Text style={styles.advOptText}>{opt.nextStep}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Feedback */}
      {answered && (
        <View
          style={[
            styles.feedbackCard,
            isCorrect ? styles.feedbackCorrect : styles.feedbackWrong,
          ]}
        >
          <Text style={styles.feedbackHeader}>
            {isCorrect
              ? '✓ Correct!'
              : difficulty === 'beginner'
                ? `✗ Incorrect — it's ${CATEGORY_LABELS[question.sound.category]}`
                : `✗ Incorrect — it's ${question.sound.name}`}
          </Text>
          <Text style={styles.feedbackSoundName}>{question.sound.name}</Text>
          {difficulty === 'advanced' ? (
            <>
              <Text style={styles.advOptSectionLabel}>Clinical significance:</Text>
              <Text style={styles.feedbackDesc}>
                {getClinicalSignificance(question.sound)}
              </Text>
              <Text style={styles.advOptSectionLabel}>Recommended next step:</Text>
              <Text style={styles.feedbackDesc}>{getNextStep(question.sound)}</Text>
            </>
          ) : (
            <Text style={styles.feedbackDesc} numberOfLines={6}>
              {question.sound.description}
            </Text>
          )}
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.8}>
            <Text style={styles.nextBtnText}>
              {currentIndex + 1 >= QUIZ_LENGTH ? 'See Results  🏆' : 'Next Question  →'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 16, paddingBottom: 40 },

  // Progress
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: { fontSize: 14, fontWeight: '600', color: Colors.textSecondary },
  scoreText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },

  // Audio card
  audioCard: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  audioCardLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  audioCardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  audioControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 8,
  },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtnActive: { backgroundColor: Colors.primaryDark },
  playBtnDisabled: { backgroundColor: Colors.border },
  playBtnIcon: { fontSize: 26, color: Colors.surface },
  replayBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  replayBtnDisabled: { borderColor: Colors.border },
  replayBtnText: { fontSize: 15, fontWeight: '600', color: Colors.primary },
  audioStatusText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },

  // Options label
  optionsLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },

  // Beginner 2×2 grid
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  optionCard: {
    width: '47%',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 8,
  },
  optionCardCorrect: {
    backgroundColor: Colors.normalLight,
    borderColor: Colors.normal,
  },
  optionCardWrong: {
    backgroundColor: Colors.abnormalLight,
    borderColor: Colors.abnormal,
  },
  optionCardDimmed: {
    backgroundColor: Colors.background,
    borderColor: Colors.border,
    opacity: 0.5,
  },
  optionEmoji: { fontSize: 32, marginBottom: 8 },
  optionLabel: { fontSize: 16, fontWeight: '700', color: Colors.text },
  optionLabelCorrect: { color: Colors.normal },
  optionLabelWrong: { color: Colors.abnormal },

  // Intermediate full-width stack
  optionsStack: { gap: 10, marginBottom: 20 },
  optionCardFull: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  optionCardFullText: { flex: 1 },
  optionSubLabel: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },

  // Advanced option cards
  advOptionCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: 14,
  },
  advOptSoundName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  advOptSectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: 6,
    marginBottom: 2,
  },
  advOptText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },

  // Feedback
  feedbackCard: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
  },
  feedbackCorrect: {
    backgroundColor: Colors.normalLight,
    borderColor: Colors.normal,
  },
  feedbackWrong: {
    backgroundColor: Colors.abnormalLight,
    borderColor: Colors.abnormal,
  },
  feedbackHeader: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  feedbackSoundName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  feedbackDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  nextBtnText: { color: Colors.surface, fontSize: 15, fontWeight: '700' },
});
