/**
 * Validation utilities for Intervals.icu MCP Server.
 */

/**
 * Validate an athlete ID format.
 */
export function validateAthleteId(athleteId: string) {
  if (!athleteId || typeof athleteId !== 'string' || athleteId.trim() === '') {
    throw new Error('Invalid athlete ID: must be a non-empty string');
  }
}

/**
 * Resolve the athlete ID to use (provided or from config).
 */
export function resolveAthleteId(athleteId: string | null | undefined, configAthleteId: string) {
  const athleteIdToUse = athleteId || configAthleteId;

  if (!athleteIdToUse) {
    return [null, 'Error: athlete_id is required but was not provided and ATHLETE_ID is not set in environment variables.'] as const;
  }

  try {
    validateAthleteId(athleteIdToUse);
    return [athleteIdToUse, null] as const;
  } catch (error) {
    return [null, `Error: ${(error as Error).message}`] as const;
  }
}

/**
 * Validate a date string in YYYY-MM-DD format.
 */
export function validateDate(dateStr: string) {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateStr)) {
    return false;
  }

  const date = new Date(dateStr);
  return !isNaN(date.getTime());
}

/**
 * Get default date range (30 days ago to today).
 */
export function getDefaultDateRange() {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30);

  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
  };
}

/**
 * Resolve date parameters with defaults.
 */
export function resolveDateParams(
  startDate: string | null | undefined,
  endDate: string | null | undefined
) {
  const defaults = getDefaultDateRange();

  const resolvedStartDate = startDate || defaults.startDate;
  const resolvedEndDate = endDate || defaults.endDate;

  if (!validateDate(resolvedStartDate)) {
    throw new Error(`Invalid start_date format: ${resolvedStartDate}. Expected YYYY-MM-DD.`);
  }

  if (!validateDate(resolvedEndDate)) {
    throw new Error(`Invalid end_date format: ${resolvedEndDate}. Expected YYYY-MM-DD.`);
  }

  return [resolvedStartDate, resolvedEndDate] as const;
}
