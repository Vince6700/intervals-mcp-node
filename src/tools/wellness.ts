/**
 * Wellness-related MCP tools for Intervals.icu.
 * 
 * This module contains tools for retrieving athlete wellness data.
 */

import { makeIntervalsRequest } from '../api/client.js';
import { getConfig } from '../config.js';
import type { ApiError, WellnessEntry } from '../types.js';
import { formatWellnessEntry } from '../utils/formatting.js';
import { resolveAthleteId, resolveDateParams } from '../utils/validation.js';

/**
 * Get wellness data for an athlete from Intervals.icu
 */
export async function getWellnessData(args: {
  athlete_id?: string;
  api_key?: string;
  start_date?: string;
  end_date?: string;
}): Promise<string> {
  const config = getConfig();

  // Resolve athlete ID
  const [athleteIdToUse, error] = resolveAthleteId(args.athlete_id, config.athleteId);
  if (error) {
    return error;
  }

  // Resolve date parameters
  let startDate: string, endDate: string;
  try {
    [startDate, endDate] = resolveDateParams(args.start_date, args.end_date);
  } catch (err) {
    return `Error: ${(err as Error).message}`;
  }

  // Call the Intervals.icu API
  const params = {
    oldest: startDate,
    newest: endDate,
  };

  const result = await makeIntervalsRequest<Record<string, WellnessEntry> | WellnessEntry[]>(
    `/athlete/${athleteIdToUse}/wellness`,
    args.api_key,
    params
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching wellness data: ${(result as ApiError).message}`;
  }

  if (!result) {
    return `No wellness data found for athlete ${athleteIdToUse} in the specified date range.`;
  }

  let wellnessSummary = 'Wellness Data:\n\n';

  // Handle both dictionary and array responses
  if (Array.isArray(result)) {
    for (const entry of result) {
      wellnessSummary += formatWellnessEntry(entry) + '\n\n';
    }
  } else if (typeof result === 'object') {
    for (const [dateStr, data] of Object.entries(result)) {
      // Add the date to the data if it's not already present
      if (typeof data === 'object' && !data.date) {
        data.date = dateStr;
      }
      wellnessSummary += formatWellnessEntry(data) + '\n\n';
    }
  }

  return wellnessSummary;
}
