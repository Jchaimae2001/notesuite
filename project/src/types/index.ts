export type Visibility = 'PRIVATE' | 'SHARED' | 'PUBLIC';
export type Permission = 'READ';

export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface Note {
  id: number;
  owner_id: number;
  title: string;
  contentMd: string;
  visibility: Visibility;
  createdAt: string;
  updatedAt: string;
  tags: Tag[];
  shares?: Share[];
  publicLink?: PublicLink;
}

export interface Tag {
  id: string;
  label: string;
}

export interface Share {
  id: number;
  note_id: number;
  sharedWithUserId: string;
  permission: Permission;
}

export interface PublicLink {
  id: number;
  note_id: number;
  url_token: string;
  expires_at?: string;
}

export interface NotesState {
  notes: Note[];
  currentNote: Note | null;
  user: User | null;
  searchQuery: string;
  selectedVisibility: Visibility | 'ALL';
  selectedTags: string[];
}