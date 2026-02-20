// Static require() map for all audio assets.
// Metro bundler requires static paths — dynamic require() is not supported.
const AUDIO_ASSETS: Record<string, number> = {
  'heart-s1-s2-normal.mp3': require('../../assets/audio/heart-s1-s2-normal.mp3'),
  'heart-s3-gallop.mp3': require('../../assets/audio/heart-s3-gallop.mp3'),
  'heart-aortic-stenosis.mp3': require('../../assets/audio/heart-aortic-stenosis.mp3'),
  'heart-mitral-regurgitation.mp3': require('../../assets/audio/heart-mitral-regurgitation.mp3'),
  'heart-s4-gallop.mp3': require('../../assets/audio/heart-s4-gallop.mp3'),
  'heart-aortic-regurgitation.mp3': require('../../assets/audio/heart-aortic-regurgitation.mp3'),
  'heart-mitral-valve-prolapse.mp3': require('../../assets/audio/heart-mitral-valve-prolapse.mp3'),
  'heart-pericardial-friction-rub.mp3': require('../../assets/audio/heart-pericardial-friction-rub.mp3'),
  'heart-innocent-murmur.mp3': require('../../assets/audio/heart-innocent-murmur.mp3'),
  'lung-vesicular-normal.mp3': require('../../assets/audio/lung-vesicular-normal.mp3'),
  'lung-bronchial.mp3': require('../../assets/audio/lung-bronchial.mp3'),
  'lung-crackles-fine.mp3': require('../../assets/audio/lung-crackles-fine.mp3'),
  'lung-crackles-coarse.mp3': require('../../assets/audio/lung-crackles-coarse.mp3'),
  'lung-wheezes.mp3': require('../../assets/audio/lung-wheezes.mp3'),
  'lung-rhonchi.mp3': require('../../assets/audio/lung-rhonchi.mp3'),
  'lung-stridor.mp3': require('../../assets/audio/lung-stridor.mp3'),
  'lung-pleural-friction-rub.mp3': require('../../assets/audio/lung-pleural-friction-rub.mp3'),
  'lung-diminished-absent.mp3': require('../../assets/audio/lung-diminished-absent.mp3'),
  'bowel-normal.mp3': require('../../assets/audio/bowel-normal.mp3'),
  'bowel-hyperactive.mp3': require('../../assets/audio/bowel-hyperactive.mp3'),
  'bowel-hypoactive.mp3': require('../../assets/audio/bowel-hypoactive.mp3'),
  'bowel-obstruction.mp3': require('../../assets/audio/bowel-obstruction.mp3'),
  'vascular-carotid-normal.mp3': require('../../assets/audio/vascular-carotid-normal.mp3'),
  'vascular-carotid-bruit.mp3': require('../../assets/audio/vascular-carotid-bruit.mp3'),
  'vascular-renal-bruit.mp3': require('../../assets/audio/vascular-renal-bruit.mp3'),
  'vascular-femoral-bruit.mp3': require('../../assets/audio/vascular-femoral-bruit.mp3'),
  'vascular-av-fistula.mp3': require('../../assets/audio/vascular-av-fistula.mp3'),
};

export default AUDIO_ASSETS;
