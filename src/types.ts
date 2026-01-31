/**
 * Type definitions for Intervals.icu API responses and internal data structures.
 */

export interface Activity {
  id: string;
  start_date_local: string;
  type: string;
  name?: string;
  description?: string;
  distance?: number;
  moving_time?: number;
  elapsed_time?: number;
  total_elevation_gain?: number;
  trainer?: boolean;
  average_watts?: number;
  weighted_average_watts?: number;
  average_heartrate?: number;
  max_heartrate?: number;
  suffer_score?: number;
  training_load?: number;
  icu_training_load?: number;
  power?: number;
  pace?: number;
  [key: string]: any;
}

export interface Event {
  id: string | number;
  start_date_local: string;
  category: string;
  name: string;
  description?: string;
  type?: string;
  moving_time?: number;
  distance?: number;
  workout_doc?: WorkoutDoc;
  [key: string]: any;
}

export interface WellnessEntry {
  id?: string;
  date?: string;
  ctl?: number;
  atl?: number;
  rampRate?: number;
  ctlLoad?: number;
  atlLoad?: number;
  sportInfo?: any;
  updated?: string;
  weight?: number;
  restingHR?: number;
  hrv?: number;
  mentalEnergy?: number;
  sleepQuality?: number;
  sleepHours?: number;
  soreness?: number;
  fatigue?: number;
  stress?: number;
  mood?: number;
  motivation?: number;
  injury?: number;
  spO2?: number;
  systolic?: number;
  diastolic?: number;
  hydration?: number;
  hydrationVolume?: number;
  readiness?: number;
  kcalConsumed?: number;
  carbs?: number;
  protein?: number;
  fat?: number;
  [key: string]: any;
}

export interface WorkoutDoc {
  workout_doc?: string;
  description?: string;
  [key: string]: any;
}

export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
}

export interface RequestParams {
  oldest?: string;
  newest?: string;
  limit?: number;
  [key: string]: any;
}
