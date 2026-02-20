# PRD: Stethoscope Learning App

## Introduction

A mobile application designed to teach medical students how to use a stethoscope effectively. The app covers the full range of body auscultation — heart, lung, bowel, and vascular sounds — through a combination of reference audio clips, explanatory content, interactive quizzes, and virtual patient simulations. It supports progressive difficulty from absolute beginner to advanced clinical scenarios, making it suitable for pre-clinical students picking up a stethoscope for the first time as well as clinical students refining their diagnostic ear.

## Goals

- Provide a comprehensive audio library of normal and abnormal auscultation sounds across heart, lung, bowel, and vascular systems
- Teach students proper stethoscope technique (placement, pressure, bell vs. diaphragm)
- Enable active learning through sound identification quizzes with increasing difficulty
- Simulate virtual patient encounters where students must auscultate and identify findings
- Track student progress and adapt difficulty based on performance
- Work offline so students can practice anywhere (e.g., on clinical rotations)

## User Stories

### US-001: App Scaffold and Navigation

**Description:** As a developer, I need the core mobile app structure with bottom tab navigation so that all features have a consistent home.

**Acceptance Criteria:**

- [ ] React Native (or chosen framework) project initialized with TypeScript
- [ ] Bottom tab navigation with four tabs: Learn, Listen, Quiz, Simulate
- [ ] Splash screen with app branding
- [ ] Basic settings screen accessible from a header icon
- [ ] App builds and runs on iOS and Android simulators
- [ ] Typecheck and lint pass

---

### US-002: Sound Library Data Model

**Description:** As a developer, I need a structured data model for auscultation sounds so that the app can organize, filter, and serve audio content.

**Acceptance Criteria:**

- [ ] Data model includes: id, name, category (heart/lung/bowel/vascular), subcategory (e.g., murmur, wheeze), description, audioFile path, bodyPlacement (where to place stethoscope), chestPiece (bell or diaphragm), difficulty (beginner/intermediate/advanced), isNormal (boolean)
- [ ] Seed data file with at least 3 example entries per category (12 total minimum)
- [ ] Audio files stored locally in the app bundle (placeholder files acceptable for now)
- [ ] Typecheck passes

---

### US-003: Learn Tab — Technique Guides

**Description:** As a first-time student, I want step-by-step guides on stethoscope technique so that I know how to hold, place, and use the stethoscope before listening to sounds.

**Acceptance Criteria:**

- [ ] Learn tab displays a list of technique modules: "Getting Started", "Parts of the Stethoscope", "Bell vs. Diaphragm", "Heart Auscultation Points", "Lung Auscultation Points", "Bowel Auscultation", "Vascular Auscultation"
- [ ] Each module contains text content with illustrations/diagrams (static images)
- [ ] Modules display in recommended learning order with a progress indicator (completed/not completed)
- [ ] Student can mark a module as complete
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

---

### US-004: Listen Tab — Sound Library Browser

**Description:** As a student, I want to browse and play auscultation sounds organized by body system so that I can learn what normal and abnormal sounds sound like.

**Acceptance Criteria:**

- [ ] Listen tab shows category filters: All, Heart, Lung, Bowel, Vascular
- [ ] Each sound card displays: name, category badge, difficulty badge, normal/abnormal indicator
- [ ] Tapping a sound card opens a detail screen with: audio player (play/pause/seek), waveform visualization, description of what the sound indicates, where to place the stethoscope (body diagram), whether to use bell or diaphragm, clinical significance
- [ ] Audio plays correctly with play/pause controls
- [ ] Filter by category works correctly
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

---

### US-005: Heart Sounds Content

**Description:** As a student, I want a complete set of heart sound references so that I can learn to distinguish normal heart sounds from pathological ones.

**Acceptance Criteria:**

- [ ] Includes the following sounds with audio clips and descriptions: Normal S1 and S2, S3 gallop, S4 gallop, Aortic stenosis murmur, Mitral regurgitation murmur, Aortic regurgitation murmur, Mitral valve prolapse click, Pericardial friction rub, Innocent/flow murmur
- [ ] Each sound has accurate clinical description including: timing in cardiac cycle, character (e.g., crescendo-decrescendo), best auscultation location, radiation pattern (if applicable)
- [ ] Descriptions reviewed for medical accuracy
- [ ] All audio files load and play without errors
- [ ] Typecheck passes

---

### US-006: Lung Sounds Content

**Description:** As a student, I want a complete set of lung sound references so that I can learn to identify respiratory conditions by sound.

**Acceptance Criteria:**

- [ ] Includes the following sounds with audio clips and descriptions: Normal vesicular breath sounds, Bronchial breath sounds, Crackles (fine), Crackles (coarse), Wheezes, Rhonchi, Stridor, Pleural friction rub, Diminished/absent breath sounds
- [ ] Each sound has accurate clinical description including: phase of respiration (inspiratory/expiratory/both), character, common associated conditions, auscultation location
- [ ] All audio files load and play without errors
- [ ] Typecheck passes

---

### US-007: Bowel and Vascular Sounds Content

**Description:** As a student, I want bowel and vascular sound references so that I have full-body auscultation coverage.

**Acceptance Criteria:**

- [ ] Bowel sounds include: Normal bowel sounds, Hyperactive bowel sounds, Hypoactive/absent bowel sounds, High-pitched (obstruction) bowel sounds
- [ ] Vascular sounds include: Normal arterial sounds, Carotid bruit, Renal artery bruit, Femoral bruit, Arteriovenous fistula thrill
- [ ] Each sound has clinical description, placement guidance, and associated conditions
- [ ] All audio files load and play without errors
- [ ] Typecheck passes

---

### US-008: Quiz Tab — Sound Identification Quizzes

**Description:** As a student, I want to test my ability to identify sounds so that I can build confidence before clinical rotations.

**Acceptance Criteria:**

- [ ] Quiz tab offers three difficulty modes: Beginner, Intermediate, Advanced
- [ ] Beginner: identify category only (heart/lung/bowel/vascular)
- [ ] Intermediate: identify the specific sound (e.g., "aortic stenosis murmur")
- [ ] Advanced: identify sound + clinical significance + recommended next step
- [ ] Each quiz presents an audio clip with multiple choice answers (4 options)
- [ ] Immediate feedback after answering: correct/incorrect with explanation
- [ ] Quiz session is 10 questions, with a score summary at the end
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

---

### US-009: Progress Tracking and Scoring

**Description:** As a student, I want to see my progress and quiz scores over time so that I can identify weak areas and track improvement.

**Acceptance Criteria:**

- [ ] Progress screen (accessible from settings or profile) shows: total sounds listened to, modules completed in Learn tab, quiz history with scores and dates, accuracy breakdown by category (heart/lung/bowel/vascular), accuracy breakdown by difficulty level
- [ ] Data persists locally on device (AsyncStorage or equivalent)
- [ ] Progress resets option available in settings
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

---

### US-010: Virtual Patient Simulation — Basic

**Description:** As a clinical student, I want to practice with virtual patient scenarios so that I can apply auscultation skills in a realistic context.

**Acceptance Criteria:**

- [ ] Simulate tab presents a virtual patient card with: patient demographics (age, sex), chief complaint, brief history
- [ ] Interactive body diagram where student taps auscultation points
- [ ] Tapping an auscultation point plays the associated sound for that patient scenario
- [ ] After listening, student selects their findings from a checklist
- [ ] Feedback screen shows: correct findings, missed findings, explanation of the diagnosis
- [ ] At least 3 patient scenarios included (one cardiac, one respiratory, one mixed)
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

---

### US-011: Offline Support

**Description:** As a student on clinical rotations, I want the app to work without internet so that I can study anywhere.

**Acceptance Criteria:**

- [ ] All audio files bundled with the app (not streamed)
- [ ] All text content, images, and diagrams available offline
- [ ] Quiz functionality works fully offline
- [ ] Progress data saved locally
- [ ] App does not show errors or blank screens when offline
- [ ] Typecheck passes

---

### US-012: Adaptive Difficulty

**Description:** As a student, I want the app to suggest what I should study next based on my performance so that I focus on my weakest areas.

**Acceptance Criteria:**

- [ ] After each quiz, app calculates accuracy per category
- [ ] Home screen or Learn tab shows "Recommended for You" section highlighting weak categories
- [ ] Quiz mode offers a "Weak Areas" option that prioritizes sounds the student gets wrong most often
- [ ] Recommendations update after each quiz session
- [ ] Typecheck and lint pass
- [ ] Verify in simulator or browser using dev-browser skill

## Functional Requirements

- FR-1: The app must include an audio library covering heart, lung, bowel, and vascular auscultation sounds with at least 28 distinct sound types
- FR-2: Each sound entry must include: audio clip, clinical description, stethoscope placement location, chest piece selection (bell/diaphragm), difficulty level, and normal/abnormal classification
- FR-3: The app must provide step-by-step technique guides with anatomical diagrams showing correct stethoscope placement
- FR-4: The quiz system must support three difficulty tiers: category identification (beginner), specific sound identification (intermediate), and clinical reasoning (advanced)
- FR-5: Each quiz question must present four multiple-choice options with one correct answer
- FR-6: The app must provide immediate feedback after each quiz answer with a clinical explanation
- FR-7: Virtual patient simulations must present a clinical scenario with an interactive body diagram for auscultation point selection
- FR-8: The app must track and persist user progress locally on the device, including quiz scores, sounds listened to, and modules completed
- FR-9: The app must calculate per-category accuracy and surface weak areas as study recommendations
- FR-10: All content (audio, text, images) must be available offline without requiring an internet connection
- FR-11: The app must run on both iOS and Android platforms

## Non-Goals

- No real-time audio analysis of a physical stethoscope (e.g., no microphone input processing)
- No multiplayer or social features (leaderboards, sharing scores)
- No video content or recorded lectures
- No integration with medical school LMS systems
- No prescription or treatment recommendation engine
- No user accounts or cloud sync (local-only for v1)
- No augmented reality stethoscope placement overlay
- No certification or accreditation tracking

## Design Considerations

- Use a clean, medical-professional aesthetic (whites, blues, subtle greens)
- Body diagrams should be anatomically clear but simple — not photorealistic
- Audio waveform visualizations help students see patterns in sounds
- Use consistent color coding: red for abnormal/pathological, green for normal, yellow for borderline
- Difficulty badges should use a clear visual scale (e.g., 1-3 stars or color gradient)
- Sound cards should be scannable — students will browse many sounds in one session
- Quiz feedback should be educational, not just "correct/incorrect"

## Technical Considerations

- **Framework:** React Native with TypeScript for cross-platform mobile support
- **Audio:** Use a reliable audio library (e.g., expo-av or react-native-sound) that supports seeking, waveform data, and background playback
- **Storage:** AsyncStorage or MMKV for progress persistence
- **Audio files:** Bundle as MP3/WAV in app assets; total size should stay under 200MB to keep app install reasonable
- **Navigation:** React Navigation with bottom tabs
- **State management:** React Context or Zustand for lightweight state
- **Testing:** Jest for unit tests; Detox or Maestro for E2E if needed
- **Medical accuracy:** All sound descriptions and clinical information should be reviewed against established medical references (e.g., Bates' Guide to Physical Examination)

## Success Metrics

- Students can identify heart, lung, bowel, and vascular sounds with 80%+ accuracy after 2 weeks of regular use
- Average quiz score improves by at least 20% between first and fifth quiz session
- Students complete all technique modules within the first 3 sessions
- App maintains a 4.5+ star rating on app stores
- 90%+ of users report feeling more confident with a stethoscope after using the app for 1 month

## Open Questions

- Should we source real clinical audio recordings (with licensing) or use high-quality synthesized sounds for v1?
- Is there a preferred medical illustration style or existing asset library the team should use?
- Should the app support multiple languages for international medical students?
- Do we need accessibility features for hearing-impaired students (e.g., visual-only mode with waveform patterns)?
- Should virtual patient scenarios be expandable via downloadable content packs in future versions?
- What level of medical review/sign-off is required before publishing content?
