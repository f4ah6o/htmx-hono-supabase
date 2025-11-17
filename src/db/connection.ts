import postgres from 'postgres';
import type { Env } from '../types';

/**
 * Create a direct PostgreSQL connection to Supabase
 */
export function createDirectConnection(env: Env) {
  const sql = postgres(env.DATABASE_URL, {
    prepare: false,
    max: 1, // Cloudflare Workers limitation
  });
  return sql;
}

/**
 * Create a PostgreSQL connection using Hyperdrive for connection pooling and caching
 */
export function createHyperdriveConnection(env: Env) {
  if (!env.HYPERDRIVE) {
    throw new Error('Hyperdrive binding not configured');
  }

  const sql = postgres(env.HYPERDRIVE.connectionString, {
    prepare: false,
    max: 1,
  });
  return sql;
}

/**
 * Get database connection based on configuration
 * Prefers Hyperdrive if available, falls back to direct connection
 */
export function getConnection(env: Env, useHyperdrive = true) {
  if (useHyperdrive && env.HYPERDRIVE) {
    return createHyperdriveConnection(env);
  }
  return createDirectConnection(env);
}
