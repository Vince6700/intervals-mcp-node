/**
 * Activity-related MCP tools for Intervals.icu.
 * 
 * This module contains tools for retrieving and managing athlete activities.
 */

import { makeIntervalsRequest } from '../api/client.js';
import { getConfig } from '../config.js';
import type { Activity, ApiError } from '../types.js';
import { formatActivitySummary, formatIntervals } from '../utils/formatting.js';
import { resolveAthleteId, resolveDateParams } from '../utils/validation.js';

/**
 * Get activities for an athlete from Intervals.icu
 */
export async function getActivities(args: {
  athlete_id?: string;
  api_key?: string;
  start_date?: string;
  end_date?: string;
  include_unnamed?: boolean;
  limit?: number;
}) {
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
    limit: args.limit || 100,
  };

  const result = await makeIntervalsRequest<Activity[]>(
    `/athlete/${athleteIdToUse}/activities`,
    args.api_key,
    params
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching activities: ${result.message}`;
  }

  // Filter activities
  let activities = Array.isArray(result) ? result : [];
  
  // Filter out unnamed activities unless requested
  if (!args.include_unnamed) {
    activities = activities.filter(
      (activity) => activity.name && activity.name !== 'Unnamed'
    );
  }

  if (activities.length === 0) {
    if (args.include_unnamed) {
      return `No valid activities found for athlete ${athleteIdToUse} in the specified date range.`;
    }
    return `No named activities found for athlete ${athleteIdToUse} in the specified date range. Try with include_unnamed=true to see all activities.`;
  }

  // Format the output
  let activitiesSummary = 'Activities:\n\n';
  for (const activity of activities) {
    activitiesSummary += formatActivitySummary(activity) + '\n\n';
  }

  return activitiesSummary;
}

/**
 * Get detailed information about a specific activity
 */
export async function getActivityDetails(args: {
  activity_id: string;
  athlete_id?: string;
  api_key?: string;
}) {
  // Call the Intervals.icu API (no athlete_id needed for this endpoint)
  const result = await makeIntervalsRequest<Activity>(
    `/activity/${args.activity_id}`,
    args.api_key
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching activity details: ${result.message}`;
  }

  // Format the output
  return formatActivitySummary(result as Activity);
}

/**
 * Get intervals for a specific activity
 */
export async function getActivityIntervals(args: {
  activity_id: string;
  athlete_id?: string;
  api_key?: string;
}) {
  // Call the Intervals.icu API (no athlete_id needed for this endpoint)
  const result = await makeIntervalsRequest<any>(
    `/activity/${args.activity_id}/intervals`,
    args.api_key
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching activity intervals: ${(result as ApiError).message}`;
  }

  // Check if we have interval data
  if (!result || typeof result !== 'object') {
    return `No interval data found for activity ${args.activity_id}.`;
  }

  // Check if the result contains expected fields
  if (!result.icu_intervals && !result.icu_groups) {
    return `No interval data or unrecognized format for activity ${args.activity_id}.`;
  }

  // Format the output - pass the intervals array to formatIntervals
  if (result.icu_intervals && Array.isArray(result.icu_intervals)) {
    return formatIntervals(result.icu_intervals);
  }

  return `No intervals found for activity ${args.activity_id}.`;
}

/**
 * Get streams (time series data) for a specific activity
 */
export async function getActivityStreams(args: {
  activity_id: string;
  athlete_id?: string;
  api_key?: string;
  types?: string[];
}) {
  // Build the streams parameter
  const streamTypes = args.types?.join(',') || 'watts,heartrate,altitude,cadence,velocity_smooth';
  
  // Call the Intervals.icu API (no athlete_id needed for this endpoint)
  const result = await makeIntervalsRequest<any>(
    `/activity/${args.activity_id}/streams`,
    args.api_key,
    { types: streamTypes }
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching activity streams: ${(result as ApiError).message}`;
  }

  // Format the output
  return JSON.stringify(result, null, 2);
}
