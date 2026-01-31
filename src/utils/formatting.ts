/**
 * Formatting utilities for displaying Intervals.icu data.
 */

import { Activity, Event, WellnessEntry } from '../types.js';

/**
 * Format an activity summary for display.
 */
export function formatActivitySummary(activity: Activity): string {
  const lines: string[] = [];

  // Basic info
  lines.push(`Activity: ${activity.name || 'Unnamed'}`);
  lines.push(`ID: ${activity.id}`);
  lines.push(`Date: ${activity.start_date_local}`);
  lines.push(`Type: ${activity.type || 'Unknown'}`);

  // Distance and time
  if (activity.distance !== undefined) {
    const distanceKm = (activity.distance / 1000).toFixed(2);
    lines.push(`Distance: ${distanceKm} km`);
  }

  if (activity.moving_time !== undefined) {
    const hours = Math.floor(activity.moving_time / 3600);
    const minutes = Math.floor((activity.moving_time % 3600) / 60);
    const seconds = activity.moving_time % 60;
    lines.push(`Moving Time: ${hours}h ${minutes}m ${seconds}s`);
  }

  // Elevation
  if (activity.total_elevation_gain !== undefined) {
    lines.push(`Elevation Gain: ${activity.total_elevation_gain}m`);
  }

  // Power metrics
  if (activity.average_watts !== undefined) {
    lines.push(`Average Power: ${activity.average_watts}W`);
  }

  if (activity.weighted_average_watts !== undefined) {
    lines.push(`Weighted Average Power: ${activity.weighted_average_watts}W`);
  }

  // Heart rate
  if (activity.average_heartrate !== undefined) {
    lines.push(`Average HR: ${activity.average_heartrate} bpm`);
  }

  if (activity.max_heartrate !== undefined) {
    lines.push(`Max HR: ${activity.max_heartrate} bpm`);
  }

  // Training load
  if (activity.icu_training_load !== undefined) {
    lines.push(`ICU Training Load: ${activity.icu_training_load}`);
  }

  if (activity.training_load !== undefined) {
    lines.push(`Training Load: ${activity.training_load}`);
  }

  // Trainer
  if (activity.trainer) {
    lines.push('Trainer: Yes');
  }

  return lines.join('\n');
}

/**
 * Format an event summary for display.
 */
export function formatEventSummary(event: Event): string {
  const lines: string[] = [];

  lines.push(`Event: ${event.name}`);
  lines.push(`ID: ${event.id}`);
  lines.push(`Date: ${event.start_date_local}`);
  lines.push(`Category: ${event.category}`);

  if (event.type) {
    lines.push(`Type: ${event.type}`);
  }

  if (event.description) {
    lines.push(`Description: ${event.description}`);
  }

  if (event.moving_time !== undefined) {
    const hours = Math.floor(event.moving_time / 3600);
    const minutes = Math.floor((event.moving_time % 3600) / 60);
    lines.push(`Moving Time: ${hours}h ${minutes}m`);
  }

  if (event.distance !== undefined) {
    const distanceKm = (event.distance / 1000).toFixed(2);
    lines.push(`Distance: ${distanceKm} km`);
  }

  return lines.join('\n');
}

/**
 * Format event details for display.
 */
export function formatEventDetails(event: Event): string {
  return formatEventSummary(event);
}

/**
 * Format a wellness entry for display.
 */
export function formatWellnessEntry(entry: WellnessEntry): string {
  const lines: string[] = [];

  if (entry.date) {
    lines.push(`Date: ${entry.date}`);
  }

  // Fitness metrics
  if (entry.ctl !== undefined) {
    lines.push(`CTL (Fitness): ${entry.ctl.toFixed(1)}`);
  }

  if (entry.atl !== undefined) {
    lines.push(`ATL (Fatigue): ${entry.atl.toFixed(1)}`);
  }

  if (entry.rampRate !== undefined) {
    lines.push(`Ramp Rate: ${entry.rampRate.toFixed(1)}`);
  }

  // Physiological metrics
  if (entry.weight !== undefined) {
    lines.push(`Weight: ${entry.weight} kg`);
  }

  if (entry.restingHR !== undefined) {
    lines.push(`Resting HR: ${entry.restingHR} bpm`);
  }

  if (entry.hrv !== undefined) {
    lines.push(`HRV: ${entry.hrv}`);
  }

  // Subjective wellness
  if (entry.sleepQuality !== undefined) {
    lines.push(`Sleep Quality: ${entry.sleepQuality}/10`);
  }

  if (entry.sleepHours !== undefined) {
    lines.push(`Sleep Hours: ${entry.sleepHours}h`);
  }

  if (entry.soreness !== undefined) {
    lines.push(`Soreness: ${entry.soreness}/10`);
  }

  if (entry.fatigue !== undefined) {
    lines.push(`Fatigue: ${entry.fatigue}/10`);
  }

  if (entry.stress !== undefined) {
    lines.push(`Stress: ${entry.stress}/10`);
  }

  if (entry.mood !== undefined) {
    lines.push(`Mood: ${entry.mood}/10`);
  }

  if (entry.motivation !== undefined) {
    lines.push(`Motivation: ${entry.motivation}/10`);
  }

  if (entry.mentalEnergy !== undefined) {
    lines.push(`Mental Energy: ${entry.mentalEnergy}/10`);
  }

  return lines.join('\n');
}

/**
 * Format activity intervals for display.
 */
export function formatIntervals(intervals: any[]): string {
  if (!intervals || intervals.length === 0) {
    return 'No intervals found';
  }

  const lines: string[] = ['Intervals:\n'];

  intervals.forEach((interval, index) => {
    lines.push(`Interval ${index + 1}:`);
    if (interval.average_watts !== undefined) {
      lines.push(`  Average Power: ${interval.average_watts}W`);
    }
    if (interval.average_heartrate !== undefined) {
      lines.push(`  Average HR: ${interval.average_heartrate} bpm`);
    }
    if (interval.duration !== undefined) {
      const minutes = Math.floor(interval.duration / 60);
      const seconds = interval.duration % 60;
      lines.push(`  Duration: ${minutes}m ${seconds}s`);
    }
    lines.push('');
  });

  return lines.join('\n');
}
