// Static require() map for all audio assets.
// Metro bundler requires static paths — dynamic require() is not supported.
const AUDIO_ASSETS: Record<string, number> = {
  'heart-s1-s2-normal.mp3': require('../../assets/audio/heart-s1-s2-normal.mp3'),
  'heart-s3-gallop.mp3': require('../../assets/audio/heart-s3-gallop.mp3'),
  'heart-aortic-stenosis.mp3': require('../../assets/audio/heart-aortic-stenosis.mp3'),
  'heart-mitral-regurgitation.mp3': require('../../assets/audio/heart-mitral-regurgitation.mp3'),
  'lung-vesicular-normal.mp3': require('../../assets/audio/lung-vesicular-normal.mp3'),
  'lung-crackles-fine.mp3': require('../../assets/audio/lung-crackles-fine.mp3'),
  'lung-wheezes.mp3': require('../../assets/audio/lung-wheezes.mp3'),
  'lung-stridor.mp3': require('../../assets/audio/lung-stridor.mp3'),
  'bowel-normal.mp3': require('../../assets/audio/bowel-normal.mp3'),
  'bowel-hyperactive.mp3': require('../../assets/audio/bowel-hyperactive.mp3'),
  'bowel-hypoactive.mp3': require('../../assets/audio/bowel-hypoactive.mp3'),
  'bowel-obstruction.mp3': require('../../assets/audio/bowel-obstruction.mp3'),
  'vascular-carotid-normal.mp3': require('../../assets/audio/vascular-carotid-normal.mp3'),
  'vascular-carotid-bruit.mp3': require('../../assets/audio/vascular-carotid-bruit.mp3'),
  'vascular-renal-bruit.mp3': require('../../assets/audio/vascular-renal-bruit.mp3'),
  'vascular-femoral-bruit.mp3': require('../../assets/audio/vascular-femoral-bruit.mp3'),
};

export default AUDIO_ASSETS;
