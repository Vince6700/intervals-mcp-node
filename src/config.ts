/**
 * Configuration management for Intervals.icu MCP Server.
 * 
 * This module handles loading and validation of configuration from environment variables.
 */

import dotenv from 'dotenv';
import { z } from 'zod';

// Load environment variables from .env file
dotenv.config();

const configSchema = z.object({
  apiKey: z.string().default(''),
  athleteId: z.string().default(''),
  intervalsApiBaseUrl: z.string().url().default('https://intervals.icu/api/v1'),
  userAgent: z.string().default('intervalsicu-mcp-server-node/1.0'),
  logLevel: z.enum(['DEBUG', 'INFO', 'WARN', 'ERROR']).default('INFO'),
});

export type Config = z.infer<typeof configSchema>;

let configInstance: Config | null = null;

/**
 * Load configuration from environment variables.
 */
export function loadConfig(): Config {
  const config = configSchema.parse({
    apiKey: process.env.API_KEY || '',
    athleteId: process.env.ATHLETE_ID || '',
    intervalsApiBaseUrl: process.env.INTERVALS_API_BASE_URL || 'https://intervals.icu/api/v1',
    userAgent: 'intervalsicu-mcp-server-node/1.0',
    logLevel: process.env.LOG_LEVEL || 'INFO',
  });

  return config;
}

/**
 * Get the configuration instance (singleton pattern).
 */
export function getConfig(): Config {
  if (!configInstance) {
    configInstance = loadConfig();
  }
  return configInstance;
}

/**
 * Reset the configuration instance (useful for testing).
 */
export function resetConfig(): void {
  configInstance = null;
}
