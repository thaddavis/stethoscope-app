export interface Module {
  id: string;
  title: string;
  summary: string;
  content: string;
  diagramLabel: string;
}

export const MODULES: Module[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    summary: 'Introduction to auscultation and this app',
    diagramLabel: 'Stethoscope Overview',
    content: `Auscultation is the act of listening to sounds from the body using a stethoscope. It is one of the most fundamental clinical skills a healthcare provider can develop.

What Is Auscultation?
Auscultation allows clinicians to evaluate the heart, lungs, bowel, and vascular system by interpreting the sounds produced by these organs. Each system produces characteristic sounds that indicate normal function or signal pathology.

How to Use This App
• Learn Tab: Study technique modules in order. Each module builds on the previous one. Mark modules complete as you finish them.
• Listen Tab: Browse the sound library to hear and study individual auscultation sounds with clinical descriptions.
• Quiz Tab: Test your ability to identify sounds by ear at increasing difficulty levels.
• Simulate Tab: Practice on virtual patients with realistic clinical scenarios.

Tips for Effective Learning
• Use headphones for best audio quality when listening to sounds.
• Study the technique modules before attempting quizzes.
• Repeat sounds multiple times — pattern recognition develops with repetition.
• Pay attention to timing, pitch, duration, and quality of each sound.

Always practice auscultation in quiet environments. Background noise significantly degrades your ability to detect subtle sounds.`,
  },
  {
    id: 'parts-of-stethoscope',
    title: 'Parts of the Stethoscope',
    summary: 'Anatomy and function of each component',
    diagramLabel: 'Stethoscope Anatomy',
    content: `Understanding your stethoscope is essential for effective auscultation. Each part plays a specific role in sound transmission.

Earpieces (Ear Tips)
Soft silicone or rubber tips that create a seal in the ear canal. The seal is critical — any gap allows ambient noise to mask the sounds you are trying to hear. Earpieces should be angled slightly forward (toward your nose) to align with the natural angle of the ear canal.

Binaurals (Ear Tubes)
Rigid metal tubes connecting the earpieces to the tubing. They should be angled forward at approximately 15 degrees for proper fit. Tension can be adjusted by gently spreading or squeezing the binaurals.

Tubing
Thick-walled rubber or PVC tubing that transmits sound vibrations. Single-lumen tubing is standard; some high-end models use double-lumen tubing within a single tube for improved sound isolation. Keep tubing away from clothing — contact creates noise artifacts.

Chestpiece
The component placed on the patient's body. Modern stethoscopes have two sides:
• Diaphragm: The large flat side. Best for high-frequency sounds.
• Bell: The small concave side (or low-pressure mode on electronic models). Best for low-frequency sounds.

Stem
The connector between the tubing and chestpiece. A rotating mechanism allows switching between bell and diaphragm modes.

Maintenance Tips
• Clean earpieces and chestpiece with 70% isopropyl alcohol wipe after each patient.
• Store away from direct sunlight and heat to prevent tubing degradation.
• Check for cracks in tubing regularly — any crack degrades sound quality significantly.`,
  },
  {
    id: 'bell-vs-diaphragm',
    title: 'Bell vs. Diaphragm',
    summary: 'When and how to use each side of the chestpiece',
    diagramLabel: 'Bell and Diaphragm Comparison',
    content: `Choosing the correct side of the chestpiece is one of the most important technical skills in auscultation. Using the wrong side can cause you to miss critical findings.

The Diaphragm
The diaphragm is the large, flat disc on the chestpiece. Apply firm pressure against the skin.

Best for high-frequency sounds:
• Normal S1 and S2 heart sounds
• Aortic and pulmonic murmurs (high-pitched)
• Breath sounds (vesicular, bronchial, crackles, wheezes)
• Bowel sounds
• Friction rubs

Technique: Press firmly so the entire diaphragm contacts the skin evenly. A poor seal creates artifact.

The Bell
The bell is the smaller, concave side of the chestpiece. Apply with LIGHT pressure — just enough to create a skin seal.

Best for low-frequency sounds:
• S3 gallop (ventricular filling sound — associated with heart failure)
• S4 gallop (atrial contraction sound — associated with hypertension, LVH)
• Mitral stenosis murmur (low-pitched rumble)
• Aortic regurgitation (Austin Flint murmur)

Critical Technique: If you press the bell too firmly, it stretches the skin and the skin acts like a diaphragm — you will lose the low-frequency sounds you are trying to hear.

Electronic Stethoscope Note
Many modern electronic stethoscopes use pressure-sensitive switching: light pressure activates bell mode, firm pressure activates diaphragm mode. Check your model's instructions.

Memory Aid
• Diaphragm = High frequency, Hard pressure
• Bell = Low frequency, Light pressure`,
  },
  {
    id: 'heart-auscultation-points',
    title: 'Heart Auscultation Points',
    summary: 'The five standard cardiac auscultation sites',
    diagramLabel: 'Cardiac Auscultation Sites',
    content: `Cardiac auscultation is performed at five standard positions on the chest wall. Each position allows you to best hear sounds generated by a specific valve or cardiac structure.

The Five Cardiac Positions

1. Aortic Area
Location: Right 2nd intercostal space (ICS), at the right sternal border
Best hears: Aortic valve sounds; aortic stenosis murmur (harsh, crescendo-decrescendo systolic murmur that may radiate to the neck)
Use: Diaphragm

2. Pulmonic Area
Location: Left 2nd intercostal space, at the left sternal border
Best hears: Pulmonic valve sounds; pulmonic stenosis murmur; physiologic splitting of S2 (heard best here on inspiration)
Use: Diaphragm

3. Erb's Point
Location: Left 3rd intercostal space, at the left sternal border
Best hears: Aortic regurgitation (high-pitched decrescendo diastolic murmur heard best when patient leans forward and holds breath in expiration)
Use: Diaphragm

4. Tricuspid Area
Location: Left 4th–5th intercostal space, at the lower left sternal border
Best hears: Tricuspid valve sounds; tricuspid regurgitation (pansystolic murmur that increases with inspiration — Carvallo's sign)
Use: Diaphragm (S1, S2); Bell (for S3, S4)

5. Mitral Area (Cardiac Apex)
Location: 5th intercostal space, midclavicular line (normally at the apex beat / point of maximal impulse)
Best hears: Mitral valve sounds; mitral stenosis (low-pitched diastolic rumble, best with bell in left lateral decubitus); mitral regurgitation (pansystolic murmur radiating to axilla)
Use: Diaphragm for high-frequency; Bell for S3, S4, and mitral stenosis

Auscultation Sequence
Move your stethoscope systematically — Aortic → Pulmonic → Erb's Point → Tricuspid → Mitral — or reverse. Consistency prevents you from skipping positions.

Patient Positioning Pearls
• Left lateral decubitus position: Brings the apex closer to the chest wall. Best position for hearing S3, S4, and mitral stenosis.
• Leaning forward: Best for aortic regurgitation murmur at Erb's point.
• Upright: Standard position for initial assessment.`,
  },
  {
    id: 'lung-auscultation-points',
    title: 'Lung Auscultation Points',
    summary: 'Systematic approach to pulmonary auscultation',
    diagramLabel: 'Lung Auscultation Zones',
    content: `Lung auscultation requires a systematic approach to compare corresponding zones bilaterally. Asymmetry between sides is often the most important finding.

Why Systematic Auscultation Matters
Pathology is often regional. Pneumonia may consolidate one lobe while the rest of the lung is normal. Comparing left to right at the same level immediately reveals asymmetry.

Posterior Chest (Preferred Zone for Most Lung Fields)
The posterior chest provides access to the largest area of lung tissue.

Zones (top to bottom, comparing left then right):
• Zone 1: Above the scapula (apices of upper lobes)
• Zone 2: Between the spine of scapula and inferior angle of scapula (middle fields)
• Zone 3: Below the inferior angle of scapula (lower lobes)

Technique: Ask the patient to cross their arms to abduct the scapulae, exposing more lung tissue. Have them breathe slowly and deeply through their mouth.

Anterior Chest
• Upper zones: Below the clavicle (upper lobes)
• Middle zones: 2nd–4th ICS (middle lobe on right, lingula on left)
• Lower zones: 5th–6th ICS (lower lobes anteriorly)

Lateral Chest
Place stethoscope in the mid-axillary line at several levels. This provides access to the right middle lobe and lingula.

Breath Sound Terminology
• Vesicular: Normal, soft, low-pitched; heard throughout inspiration and early expiration
• Bronchial: Loud, high-pitched; normal over trachea only — abnormal elsewhere
• Bronchovesicular: Intermediate; normal over main bronchi
• Absent/Diminished: Reduced airflow, pleural effusion, pneumothorax, obesity

Count the Breath Sounds
Auscultate at each zone for at least one full breath cycle. Note: quality, intensity, added sounds (crackles, wheezes, rhonchi), and comparison side to side.`,
  },
  {
    id: 'bowel-auscultation',
    title: 'Bowel Auscultation',
    summary: 'Assessing intestinal sounds in all four quadrants',
    diagramLabel: 'Abdominal Quadrant Map',
    content: `Bowel auscultation is performed before percussion and palpation, as physical manipulation of the abdomen can alter bowel sounds.

Normal Bowel Sounds
Normal bowel sounds are produced by the movement of air and fluid through the intestines. They are described as clicks and gurgles occurring at a frequency of 5–30 per minute. They are heard intermittently and vary in pitch and intensity.

The Four Quadrants
Auscultate in all four quadrants, spending at least 15–30 seconds in each:

• Right Upper Quadrant (RUQ): Liver and right colon, hepatic flexure
• Left Upper Quadrant (LUQ): Spleen, left colon, splenic flexure
• Right Lower Quadrant (RLQ): Cecum, appendix, terminal ileum
• Left Lower Quadrant (LLQ): Sigmoid colon, descending colon

Starting Point: Many clinicians start in the RLQ (over the cecum/ileocecal valve) as this is the most reliably active area.

Abnormal Findings

Hyperactive Bowel Sounds:
Loud, high-pitched, frequent sounds ("borborygmi"). Causes include gastroenteritis, early bowel obstruction, diarrhea, or hunger.

Hypoactive/Absent Bowel Sounds:
Decreased or absent sounds after listening for 2 minutes. Causes include ileus (post-operative or from peritonitis), severe obstruction, or opioid use.

High-Pitched Rushes (Obstruction):
Intense, high-pitched tinkling sounds with rushes — classic for mechanical small bowel obstruction.

Vascular Bruits:
During abdominal auscultation, also listen for bruits over the aorta (midline, above umbilicus) and renal arteries (2–3 cm lateral to midline, above umbilicus).

Technical Note
Use the diaphragm for bowel sounds. Avoid pressing too firmly — this can compress bowel and reduce sound transmission.`,
  },
  {
    id: 'vascular-auscultation',
    title: 'Vascular Auscultation',
    summary: 'Detecting bruits and vascular sounds',
    diagramLabel: 'Vascular Auscultation Sites',
    content: `Vascular auscultation involves listening for abnormal turbulent flow (bruits) in major arteries and veins. Normal arterial flow is silent or has a soft pulsatile quality.

What Is a Bruit?
A bruit (from French: "noise") is a whooshing or blowing sound produced by turbulent blood flow, typically associated with:
• Arterial stenosis (narrowing)
• Arteriovenous fistulas
• Hyperdynamic states (anemia, hyperthyroidism, fever)

Major Vascular Auscultation Sites

1. Carotid Arteries
Location: Medial to the sternocleidomastoid muscle at the level of the thyroid cartilage
Finding: A carotid bruit suggests internal carotid stenosis. Clinical significance: risk factor for stroke.
Distinguish from: Transmitted cardiac murmur (aortic stenosis murmur can radiate to the neck). A true carotid bruit is loudest at the neck, a transmitted murmur is loudest at the aortic area.
Use: Diaphragm

2. Abdominal Aorta
Location: Midline, 2–3 cm above the umbilicus
Finding: Bruit may indicate aortic aneurysm or severe atherosclerosis.
Use: Diaphragm

3. Renal Arteries
Location: 2–3 cm lateral to the midline, just above the umbilicus (costovertebral angle posteriorly)
Finding: Renal artery bruit suggests renal artery stenosis — a cause of renovascular hypertension.
Use: Diaphragm

4. Iliac and Femoral Arteries
Location: Femoral triangle (below inguinal ligament)
Finding: Femoral bruit indicates peripheral arterial disease.
Use: Diaphragm

5. Popliteal and Peripheral Arteries
The popliteal, dorsalis pedis, and posterior tibial arteries are palpated, not typically auscultated.

Arteriovenous Fistulas
AV fistulas (e.g., dialysis access in forearm) produce a continuous machinery-like murmur ("thrill") audible both systole and diastole. A palpable thrill confirms patency.

Documentation
Record: location, character (soft/harsh), timing (systolic/continuous), radiation, and intensity.`,
  },
];

export function getModuleById(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}
