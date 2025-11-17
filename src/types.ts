// Type definitions for the Contact App

export interface Contact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface ContactInput {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
}

export interface Env {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  DATABASE_URL: string;
  HYPERDRIVE?: Hyperdrive;
}

export interface Hyperdrive {
  connectionString: string;
}

export interface BenchmarkResult {
  method: 'direct' | 'hyperdrive';
  operation: string;
  duration: number;
  success: boolean;
  error?: string;
}
