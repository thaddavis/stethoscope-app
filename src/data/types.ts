export type SoundCategory = 'heart' | 'lung' | 'bowel' | 'vascular';
export type ChestPiece = 'bell' | 'diaphragm';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Sound {
  id: string;
  name: string;
  category: SoundCategory;
  subcategory: string;
  description: string;
  audioFile: string;
  bodyPlacement: string;
  chestPiece: ChestPiece;
  difficulty: Difficulty;
  isNormal: boolean;
}
