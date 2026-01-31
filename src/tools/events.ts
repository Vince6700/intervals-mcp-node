/**
 * Event-related MCP tools for Intervals.icu.
 * 
 * This module contains tools for retrieving, creating, updating, and deleting athlete events.
 */

import { makeIntervalsRequest } from '../api/client.js';
import { getConfig } from '../config.js';
import type { ApiError, Event } from '../types.js';
import { formatEventDetails, formatEventSummary } from '../utils/formatting.js';
import { resolveAthleteId, resolveDateParams, validateDate } from '../utils/validation.js';

/**
 * Resolve workout type from name
 */
function resolveWorkoutType(name: string | undefined, workoutType: string | undefined): string {
  if (workoutType) {
    return workoutType;
  }

  const nameLower = (name || '').toLowerCase();
  const mapping: [string, string[]][] = [
    ['Ride', ['bike', 'cycle', 'cycling', 'ride']],
    ['Run', ['run', 'running', 'jog', 'jogging']],
    ['Swim', ['swim', 'swimming', 'pool']],
    ['Walk', ['walk', 'walking', 'hike', 'hiking']],
    ['Row', ['row', 'rowing']],
  ];

  for (const [workout, keywords] of mapping) {
    if (keywords.some((keyword) => nameLower.includes(keyword))) {
      return workout;
    }
  }

  return 'Ride'; // Default
}

/**
 * Get events for an athlete from Intervals.icu
 */
export async function getEvents(args: {
  athlete_id?: string;
  api_key?: string;
  start_date?: string;
  end_date?: string;
  category?: string;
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
  const params: any = {
    oldest: startDate,
    newest: endDate,
  };

  if (args.category) {
    params.category = args.category;
  }

  const result = await makeIntervalsRequest<Event[]>(
    `/athlete/${athleteIdToUse}/events`,
    args.api_key,
    params
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching events: ${result.message}`;
  }

  const events = Array.isArray(result) ? result : [];

  if (events.length === 0) {
    return `No events found for athlete ${athleteIdToUse} in the specified date range.`;
  }

  // Format the output
  let eventsSummary = 'Events:\n\n';
  for (const event of events) {
    eventsSummary += formatEventSummary(event) + '\n\n';
  }

  return eventsSummary;
}

/**
 * Get a specific event by ID
 */
export async function getEventById(args: {
  event_id: string;
  athlete_id?: string;
  api_key?: string;
}): Promise<string> {
  const config = getConfig();

  // Resolve athlete ID
  const [athleteIdToUse, error] = resolveAthleteId(args.athlete_id, config.athleteId);
  if (error) {
    return error;
  }

  // Call the Intervals.icu API
  const result = await makeIntervalsRequest<Event>(
    `/athlete/${athleteIdToUse}/events/${args.event_id}`,
    args.api_key
  );

  // Check for errors
  if ('error' in result) {
    return `Error fetching event: ${result.message}`;
  }

  // Format the output
  return formatEventDetails(result as Event);
}

/**
 * Add a new event
 */
export async function addEvent(args: {
  name: string;
  start_date: string;
  athlete_id?: string;
  api_key?: string;
  workout_type?: string;
  description?: string;
  moving_time?: number;
  distance?: number;
}): Promise<string> {
  const config = getConfig();

  // Resolve athlete ID
  const [athleteIdToUse, error] = resolveAthleteId(args.athlete_id, config.athleteId);
  if (error) {
    return error;
  }

  // Validate start date
  if (!validateDate(args.start_date)) {
    return `Error: Invalid start_date format: ${args.start_date}. Expected YYYY-MM-DD.`;
  }

  // Prepare event data
  const resolvedWorkoutType = resolveWorkoutType(args.name, args.workout_type);
  const eventData = {
    start_date_local: `${args.start_date}T00:00:00`,
    category: 'WORKOUT',
    name: args.name,
    description: args.description || null,
    type: resolvedWorkoutType,
    moving_time: args.moving_time || null,
    distance: args.distance || null,
  };

  // Call the Intervals.icu API
  const result = await makeIntervalsRequest<Event>(
    `/athlete/${athleteIdToUse}/events`,
    args.api_key,
    undefined,
    'POST',
    eventData
  );

  // Check for errors
  if ('error' in result) {
    return `Error creating event: ${result.message}`;
  }

  return `Successfully created event: ${JSON.stringify(result, null, 2)}`;
}

/**
 * Delete an event
 */
export async function deleteEvent(args: {
  event_id: string;
  athlete_id?: string;
  api_key?: string;
}): Promise<string> {
  const config = getConfig();

  // Resolve athlete ID
  const [athleteIdToUse, error] = resolveAthleteId(args.athlete_id, config.athleteId);
  if (error) {
    return error;
  }

  // Call the Intervals.icu API
  const result = await makeIntervalsRequest<any>(
    `/athlete/${athleteIdToUse}/events/${args.event_id}`,
    args.api_key,
    undefined,
    'DELETE'
  );

  // Check for errors
  if ('error' in result) {
    return `Error deleting event: ${(result as ApiError).message}`;
  }

  return `Successfully deleted event ${args.event_id}`;
}
