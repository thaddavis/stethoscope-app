import { Sound } from './types';

export const sounds: Sound[] = [
  // HEART SOUNDS (4 entries)
  {
    id: 'heart-s1-s2-normal',
    name: 'Normal S1 and S2',
    category: 'heart',
    subcategory: 'Normal Heart Sounds',
    description:
      'The "lub-dub" of a normal heartbeat. S1 (lub) occurs at mitral and tricuspid valve closure; S2 (dub) occurs at aortic and pulmonic valve closure.',
    audioFile: 'heart-s1-s2-normal.mp3',
    bodyPlacement: 'Apex (5th intercostal space, midclavicular line)',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: true,
  },
  {
    id: 'heart-s3-gallop',
    name: 'S3 Gallop',
    category: 'heart',
    subcategory: 'Extra Heart Sounds',
    description:
      'A low-frequency sound heard early in diastole after S2, creating a "Ken-tuck-y" gallop rhythm. Associated with heart failure and volume overload.',
    audioFile: 'heart-s3-gallop.mp3',
    bodyPlacement: 'Apex (5th intercostal space, midclavicular line)',
    chestPiece: 'bell',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'heart-aortic-stenosis',
    name: 'Aortic Stenosis Murmur',
    category: 'heart',
    subcategory: 'Murmurs',
    description:
      'A harsh, crescendo-decrescendo systolic ejection murmur best heard at the right upper sternal border. Radiates to the carotid arteries. Associated with a narrowed aortic valve.',
    audioFile: 'heart-aortic-stenosis.mp3',
    bodyPlacement: 'Right 2nd intercostal space, sternal border (aortic area)',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'heart-mitral-regurgitation',
    name: 'Mitral Regurgitation Murmur',
    category: 'heart',
    subcategory: 'Murmurs',
    description:
      'A holosystolic (pansystolic) blowing murmur best heard at the apex, radiating to the axilla. Caused by backflow of blood through an incompetent mitral valve.',
    audioFile: 'heart-mitral-regurgitation.mp3',
    bodyPlacement: 'Apex (5th intercostal space, midclavicular line)',
    chestPiece: 'diaphragm',
    difficulty: 'advanced',
    isNormal: false,
  },
  {
    id: 'heart-s4-gallop',
    name: 'S4 Gallop',
    category: 'heart',
    subcategory: 'Extra Heart Sounds',
    description:
      'A low-frequency sound heard in late diastole just before S1, creating a "Ten-nes-see" gallop rhythm. Caused by forceful atrial contraction into a stiff, non-compliant ventricle. Associated with hypertension, aortic stenosis, and hypertrophic cardiomyopathy. Best appreciated with the patient in the left lateral decubitus position.',
    audioFile: 'heart-s4-gallop.mp3',
    bodyPlacement: 'Apex (5th intercostal space, midclavicular line)',
    chestPiece: 'bell',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'heart-aortic-regurgitation',
    name: 'Aortic Regurgitation Murmur',
    category: 'heart',
    subcategory: 'Murmurs',
    description:
      'A high-pitched, blowing, decrescendo diastolic murmur beginning immediately after S2. Best heard at the left sternal border (3rd–4th intercostal space) with the patient sitting up, leaning forward, and holding breath in expiration. Radiates toward the apex. Associated with aortic valve insufficiency allowing backflow into the left ventricle.',
    audioFile: 'heart-aortic-regurgitation.mp3',
    bodyPlacement: 'Left 3rd–4th intercostal space, sternal border (Erb\'s point)',
    chestPiece: 'diaphragm',
    difficulty: 'advanced',
    isNormal: false,
  },
  {
    id: 'heart-mitral-valve-prolapse',
    name: 'Mitral Valve Prolapse Click',
    category: 'heart',
    subcategory: 'Extra Heart Sounds',
    description:
      'A high-pitched, mid-systolic click caused by the sudden tensing of the mitral valve leaflets as they prolapse into the left atrium. May be followed by a late systolic murmur of mitral regurgitation. The click moves earlier with standing (decreased preload) and later with squatting (increased preload). A common finding, often benign.',
    audioFile: 'heart-mitral-valve-prolapse.mp3',
    bodyPlacement: 'Apex (5th intercostal space, midclavicular line)',
    chestPiece: 'diaphragm',
    difficulty: 'advanced',
    isNormal: false,
  },
  {
    id: 'heart-pericardial-friction-rub',
    name: 'Pericardial Friction Rub',
    category: 'heart',
    subcategory: 'Extra Heart Sounds',
    description:
      'A high-pitched, scratchy, "leather-on-leather" sound with up to three components: systolic (loudest), early diastolic, and late diastolic (atrial systole). Best heard at the left sternal border with the patient leaning forward and breath held in expiration. Classic sign of pericarditis. Does not radiate and varies with position.',
    audioFile: 'heart-pericardial-friction-rub.mp3',
    bodyPlacement: 'Left sternal border (3rd–4th intercostal space)',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'heart-innocent-murmur',
    name: 'Innocent/Flow Murmur',
    category: 'heart',
    subcategory: 'Murmurs',
    description:
      'A soft (grade 1–2/6), short, mid-systolic ejection murmur with a musical or vibratory quality. Best heard at the left sternal border (2nd–3rd intercostal space). Does not radiate. Increases with fever, anemia, pregnancy, and exercise. Has no associated thrill, click, or other abnormal sounds. Occurs in healthy individuals and requires no treatment.',
    audioFile: 'heart-innocent-murmur.mp3',
    bodyPlacement: 'Left 2nd–3rd intercostal space, sternal border',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: true,
  },

  // LUNG SOUNDS (9 entries)
  {
    id: 'lung-vesicular-normal',
    name: 'Normal Vesicular Breath Sounds',
    category: 'lung',
    subcategory: 'Normal Breath Sounds',
    description:
      'Soft, low-pitched sounds heard over most of the lung fields. Inspiration is longer and louder than expiration (inspiration:expiration ratio ~3:1). The normal sound of air moving through peripheral airways. Present throughout inspiration and the first third of expiration.',
    audioFile: 'lung-vesicular-normal.mp3',
    bodyPlacement: 'Posterior lung fields bilaterally, mid-axillary lines',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: true,
  },
  {
    id: 'lung-bronchial',
    name: 'Bronchial Breath Sounds',
    category: 'lung',
    subcategory: 'Normal Breath Sounds',
    description:
      'Loud, high-pitched, tubular sounds with a hollow, blowing quality. Expiration is longer and louder than inspiration (ratio reversed from vesicular). A gap may be heard between inspiration and expiration. Normal when auscultated over the trachea and large bronchi; abnormal (indicating consolidation or atelectasis) when heard over peripheral lung fields. Phase: both inspiratory and expiratory. Associated conditions when heard peripherally: lobar pneumonia, pulmonary consolidation.',
    audioFile: 'lung-bronchial.mp3',
    bodyPlacement: 'Trachea and sternum (normally); peripheral if consolidation present',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: true,
  },
  {
    id: 'lung-crackles-fine',
    name: 'Fine Crackles',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'Soft, high-pitched discontinuous sounds (like rubbing hair near the ear) heard in late inspiration. Phase: predominantly late inspiratory. Character: brief, high-pitched popping or crackling. Do not clear with coughing. Associated with pulmonary fibrosis, early pulmonary edema, and early pneumonia.',
    audioFile: 'lung-crackles-fine.mp3',
    bodyPlacement: 'Posterior lung bases bilaterally',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'lung-crackles-coarse',
    name: 'Coarse Crackles',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'Loud, low-pitched, bubbly or gurgling discontinuous sounds. Phase: early to mid inspiratory, sometimes expiratory as well. Character: coarser and lower-pitched than fine crackles; described as a bubbling or wet crackling. May partially clear with coughing, unlike fine crackles. Associated conditions: COPD exacerbation, bronchiectasis, severe pulmonary edema, resolving pneumonia.',
    audioFile: 'lung-crackles-coarse.mp3',
    bodyPlacement: 'Anterior and posterior lung fields bilaterally',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'lung-wheezes',
    name: 'Wheezes',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'High-pitched, continuous musical sounds. Phase: predominantly expiratory, but may be inspiratory and expiratory in severe obstruction. Character: a high-pitched whistling or squeaking tone caused by air forced through narrowed airways. Do not clear with coughing. Associated conditions: asthma, COPD, anaphylaxis, bronchospasm, foreign body.',
    audioFile: 'lung-wheezes.mp3',
    bodyPlacement: 'Anterior and posterior lung fields bilaterally',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: false,
  },
  {
    id: 'lung-rhonchi',
    name: 'Rhonchi',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'Low-pitched, continuous snoring or gurgling sounds caused by secretions or obstruction in the large airways. Phase: predominantly expiratory but can occur in inspiration. Character: low-pitched rumbling or snoring quality, distinct from high-pitched wheezes. Often partially or fully clear with coughing — a key distinguishing feature. Associated conditions: chronic bronchitis, COPD, mucus plugging, aspiration.',
    audioFile: 'lung-rhonchi.mp3',
    bodyPlacement: 'Anterior chest over large airways; posterior lower lobes',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'lung-stridor',
    name: 'Stridor',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'A high-pitched, harsh inspiratory sound caused by upper airway obstruction. Phase: predominantly inspiratory (extrathoracic obstruction). Character: monophonic, loud, heard without a stethoscope. A medical emergency sign indicating critical narrowing of the trachea or larynx. Associated conditions: croup, epiglottitis, foreign body aspiration, post-extubation laryngeal edema, anaphylaxis.',
    audioFile: 'lung-stridor.mp3',
    bodyPlacement: 'Neck and upper anterior chest over trachea',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: false,
  },
  {
    id: 'lung-pleural-friction-rub',
    name: 'Pleural Friction Rub',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'A coarse, grating, or creaking sound like leather rubbing against leather. Phase: both inspiratory and expiratory, with a biphasic quality. Character: superficial and localized; does not clear with coughing; may decrease when breath is held. Caused by inflamed visceral and parietal pleural surfaces rubbing together. Associated conditions: pleuritis, pleurisy, pneumonia with pleural involvement, pulmonary infarction, autoimmune disease.',
    audioFile: 'lung-pleural-friction-rub.mp3',
    bodyPlacement: 'Lateral chest wall, often at the lower lung lobes',
    chestPiece: 'diaphragm',
    difficulty: 'advanced',
    isNormal: false,
  },
  {
    id: 'lung-diminished-absent',
    name: 'Diminished/Absent Breath Sounds',
    category: 'lung',
    subcategory: 'Abnormal Breath Sounds',
    description:
      'Significantly reduced or completely absent breath sounds over a lung region. Phase: both inspiratory and expiratory components are decreased. Character: sounds seem distant, muffled, or entirely absent in affected areas. Compare symmetry between sides. Associated conditions: pleural effusion, pneumothorax, severe COPD/emphysema, massive consolidation, lobar collapse, hemothorax, obesity, or poor respiratory effort.',
    audioFile: 'lung-diminished-absent.mp3',
    bodyPlacement: 'Affected region (unilateral for effusion/pneumothorax; bilateral for COPD)',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },

  // BOWEL SOUNDS (4 entries)
  {
    id: 'bowel-normal',
    name: 'Normal Bowel Sounds',
    category: 'bowel',
    subcategory: 'Normal Bowel Sounds',
    description:
      'Intermittent gurgling or bubbling sounds occurring 5–30 times per minute. Result from normal peristalsis moving gas and fluid through the intestines.',
    audioFile: 'bowel-normal.mp3',
    bodyPlacement: 'All four quadrants of the abdomen',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: true,
  },
  {
    id: 'bowel-hyperactive',
    name: 'Hyperactive Bowel Sounds',
    category: 'bowel',
    subcategory: 'Abnormal Bowel Sounds',
    description:
      'Loud, frequent, high-pitched gurgling sounds (borborygmi). Associated with gastroenteritis, early intestinal obstruction, or after a meal. More than 30 sounds per minute.',
    audioFile: 'bowel-hyperactive.mp3',
    bodyPlacement: 'All four quadrants of the abdomen',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: false,
  },
  {
    id: 'bowel-hypoactive',
    name: 'Hypoactive Bowel Sounds',
    category: 'bowel',
    subcategory: 'Abnormal Bowel Sounds',
    description:
      'Infrequent, quiet sounds or silence. Associated with post-surgery ileus, peritonitis, or severe electrolyte imbalance. Absence for 2+ minutes is clinically significant.',
    audioFile: 'bowel-hypoactive.mp3',
    bodyPlacement: 'All four quadrants of the abdomen',
    chestPiece: 'diaphragm',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'bowel-obstruction',
    name: 'High-Pitched Obstruction Sounds',
    category: 'bowel',
    subcategory: 'Abnormal Bowel Sounds',
    description:
      'High-pitched, tinkling, or rushing sounds with periods of silence. Classic presentation of mechanical small bowel obstruction where peristalsis fights against the obstruction.',
    audioFile: 'bowel-obstruction.mp3',
    bodyPlacement: 'Periumbilical and all quadrants',
    chestPiece: 'diaphragm',
    difficulty: 'advanced',
    isNormal: false,
  },

  // VASCULAR SOUNDS (4 entries)
  {
    id: 'vascular-carotid-normal',
    name: 'Normal Carotid Flow',
    category: 'vascular',
    subcategory: 'Normal Vascular Sounds',
    description:
      'Soft, pulsatile sounds synchronous with the heartbeat. Normal turbulence-free blood flow through the carotid arteries without bruits.',
    audioFile: 'vascular-carotid-normal.mp3',
    bodyPlacement: 'Lateral neck, along the carotid artery bilaterally',
    chestPiece: 'bell',
    difficulty: 'beginner',
    isNormal: true,
  },
  {
    id: 'vascular-carotid-bruit',
    name: 'Carotid Bruit',
    category: 'vascular',
    subcategory: 'Bruits',
    description:
      'A swooshing systolic sound caused by turbulent blood flow through a stenotic carotid artery. Associated with atherosclerosis and increased risk of stroke.',
    audioFile: 'vascular-carotid-bruit.mp3',
    bodyPlacement: 'Lateral neck, along the carotid artery bilaterally',
    chestPiece: 'bell',
    difficulty: 'intermediate',
    isNormal: false,
  },
  {
    id: 'vascular-renal-bruit',
    name: 'Renal Artery Bruit',
    category: 'vascular',
    subcategory: 'Bruits',
    description:
      'A systolic or continuous murmur heard in the epigastrium or flank. Associated with renal artery stenosis, a cause of secondary hypertension.',
    audioFile: 'vascular-renal-bruit.mp3',
    bodyPlacement: 'Epigastrium and costovertebral angles bilaterally',
    chestPiece: 'bell',
    difficulty: 'advanced',
    isNormal: false,
  },
  {
    id: 'vascular-femoral-bruit',
    name: 'Femoral Bruit',
    category: 'vascular',
    subcategory: 'Bruits',
    description:
      'A systolic swooshing sound over the femoral artery indicating peripheral arterial disease. Associated with atherosclerosis in the lower extremity circulation.',
    audioFile: 'vascular-femoral-bruit.mp3',
    bodyPlacement: 'Femoral triangle in the groin bilaterally',
    chestPiece: 'bell',
    difficulty: 'intermediate',
    isNormal: false,
  },
];

export const getSoundsByCategory = (category: string): Sound[] => {
  return sounds.filter((s) => s.category === category);
};

export const getSoundById = (id: string): Sound | undefined => {
  return sounds.find((s) => s.id === id);
};
