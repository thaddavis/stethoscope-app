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

  // LUNG SOUNDS (4 entries)
  {
    id: 'lung-vesicular-normal',
    name: 'Normal Vesicular Breath Sounds',
    category: 'lung',
    subcategory: 'Normal Breath Sounds',
    description:
      'Soft, low-pitched sounds heard over most of the lung fields. Inspiration is longer and louder than expiration. The normal sound of air moving through peripheral airways.',
    audioFile: 'lung-vesicular-normal.mp3',
    bodyPlacement: 'Posterior lung fields bilaterally',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: true,
  },
  {
    id: 'lung-crackles-fine',
    name: 'Fine Crackles',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'Soft, high-pitched discontinuous sounds (like rubbing hair near the ear) heard in late inspiration. Associated with pulmonary fibrosis, early pulmonary edema, and early pneumonia.',
    audioFile: 'lung-crackles-fine.mp3',
    bodyPlacement: 'Posterior lung bases bilaterally',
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
      'High-pitched, continuous musical sounds heard predominantly on expiration. Caused by narrowed or obstructed airways. Associated with asthma, COPD, and bronchospasm.',
    audioFile: 'lung-wheezes.mp3',
    bodyPlacement: 'Anterior and posterior lung fields bilaterally',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
    isNormal: false,
  },
  {
    id: 'lung-stridor',
    name: 'Stridor',
    category: 'lung',
    subcategory: 'Adventitious Sounds',
    description:
      'A high-pitched, harsh inspiratory sound caused by upper airway obstruction. A medical emergency sign indicating critical narrowing of the trachea or larynx.',
    audioFile: 'lung-stridor.mp3',
    bodyPlacement: 'Neck and upper anterior chest',
    chestPiece: 'diaphragm',
    difficulty: 'beginner',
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
