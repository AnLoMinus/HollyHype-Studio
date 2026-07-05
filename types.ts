export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: 'user' | 'admin';
  tokensUsed: number;
  tokensLimit: number;
  lastLogin: any;
  createdAt: any;
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  stylePrompt: string;
  color: string; // Tailwind color class suffix (e.g., 'purple', 'green')
}

export type BlockType = 'chorus' | 'verse' | 'intro' | 'outro' | 'bridge';

export type Language = 'hebrew' | 'english' | 'russian';

export interface LyricBlock {
  type: BlockType;
  content: string;
}

export interface RapState {
  topic: string;
  personaId: string;
  lyrics: LyricBlock[];
  albumArtUrl: string | null;
  isLoadingLyrics: boolean;
  isLoadingArt: boolean;
  error: string | null;
}

export interface GeneratedRapResponse {
  blocks: LyricBlock[];
  title: string;
}

export interface Song {
  id?: string;
  uid: string;
  title: string;
  lyrics: LyricBlock[];
  style: string;
  albumArtUrl: string | null;
  sunoUrl?: string;
  albumId?: string;
  dueDate?: any; // Timestamp or string
  createdAt: any;
}

export interface CustomStyle {
  id?: string;
  uid: string;
  name: string;
  prompt: string;
  createdAt: any;
}

export interface Album {
  id?: string;
  uid: string;
  title: string;
  description: string;
  artUrl: string | null;
  createdAt: any;
}
