export interface Env {
  DB: D1Database;
  JWT_SECRET: string;
  ENVIRONMENT: string;
  ALLOW_SIGNUPS: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  profile_color: string;
  encrypted_notes_password_hash?: string | null;
  created_at: number;
  updated_at: number;
}

export interface JWTPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

export interface StashItem {
  id: string;
  user_id: string;
  type: 'link' | 'note' | 'idea';
  title: string;
  url?: string;
  description?: string;
  image?: string;
  favicon?: string;
  content?: string;
  color?: string;
  format?: 'md' | 'txt'; // For notes: markdown or plain text
  tags: string[];
  pinned: boolean;
  collection_id?: string | null;
  is_encrypted: boolean;
  deleted: boolean;
  deleted_at: number | null;
  created_at: number;
  updated_at: number;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  emoji?: string;
  created_at: number;
}

export interface AIConfig {
  id: string;
  user_id: string;
  provider_type: 'gemini' | 'openai-compat' | 'groq' | 'mistral' | 'claude' | 'openai' | 'brave-search';
  encrypted_api_key: string;
  model_id: string;
  base_url?: string;
  enable_search?: boolean;
  brave_search_api_key?: string;
  created_at: number;
  updated_at: number;
}

export interface AIConfigRequest {
  provider_type: 'gemini' | 'openai-compat' | 'groq' | 'mistral' | 'claude' | 'openai' | 'brave-search';
  api_key: string; // Plain text, will be encrypted server-side
  model_id: string;
  base_url?: string;
  enable_search?: boolean;
  brave_search_api_key?: string;
}

export interface AIConfigResponse {
  provider_type: 'gemini' | 'openai-compat' | 'groq' | 'mistral' | 'claude' | 'openai' | 'brave-search';
  model_id: string;
  base_url?: string;
  enable_search?: boolean;
  brave_search_api_key?: string;
  has_api_key: boolean; // Don't send the actual key back
}
