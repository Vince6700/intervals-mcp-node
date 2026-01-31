#!/usr/bin/env node

/**
 * Intervals.icu MCP Server
 * 
 * This module implements a Model Context Protocol (MCP) server for connecting
 * Claude with the Intervals.icu API. It provides tools for retrieving and managing
 * athlete data, including activities, events, workouts, and wellness metrics.
 * 
 * Main Features:
 *   - Activity retrieval and detailed analysis
 *   - Event management (races, workouts, calendar items)
 *   - Wellness data tracking and visualization
 *   - Error handling with user-friendly messages
 *   - Configurable parameters with environment variable support
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { getConfig } from './config.js';

// Import tool implementations
import {
    getActivities,
    getActivityDetails,
    getActivityIntervals,
    getActivityStreams,
} from './tools/activities.js';
import {
    addEvent,
    deleteEvent,
    getEventById,
    getEvents,
} from './tools/events.js';
import { getWellnessData } from './tools/wellness.js';

// Create server instance
const server = new McpServer(
  {
    name: 'intervals-mcp-node',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tools
server.registerTool('get_activities', {
  description: 'Get activities for an athlete from Intervals.icu',
  inputSchema: {
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
    start_date: z.string().optional().describe('Start date in YYYY-MM-DD format (optional, defaults to 30 days ago)'),
    end_date: z.string().optional().describe('End date in YYYY-MM-DD format (optional, defaults to today)'),
    include_unnamed: z.boolean().optional().describe('Include unnamed activities (optional, defaults to false)'),
    limit: z.number().optional().describe('Maximum number of activities to return (optional, defaults to 100)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getActivities(args as any) }] };
});

server.registerTool('get_activity_details', {
  description: 'Get detailed information about a specific activity',
  inputSchema: {
    activity_id: z.string().describe('The activity ID'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getActivityDetails(args as any) }] };
});

server.registerTool('get_activity_intervals', {
  description: 'Get intervals for a specific activity',
  inputSchema: {
    activity_id: z.string().describe('The activity ID'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getActivityIntervals(args as any) }] };
});

server.registerTool('get_activity_streams', {
  description: 'Get streams (time series data) for a specific activity',
  inputSchema: {
    activity_id: z.string().describe('The activity ID'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
    types: z.array(z.string()).optional().describe('Stream types to retrieve (e.g., watts, heartrate, altitude, cadence, velocity_smooth)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getActivityStreams(args as any) }] };
});

server.registerTool('get_events', {
  description: 'Get events (workouts, races, etc.) for an athlete from Intervals.icu',
  inputSchema: {
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
    start_date: z.string().optional().describe('Start date in YYYY-MM-DD format (optional, defaults to 30 days ago)'),
    end_date: z.string().optional().describe('End date in YYYY-MM-DD format (optional, defaults to today)'),
    category: z.string().optional().describe('Event category filter (e.g., WORKOUT, RACE)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getEvents(args as any) }] };
});

server.registerTool('get_event_by_id', {
  description: 'Get a specific event by ID',
  inputSchema: {
    event_id: z.string().describe('The event ID'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getEventById(args as any) }] };
});

server.registerTool('add_event', {
  description: 'Add a new event to the athlete\'s calendar',
  inputSchema: {
    name: z.string().describe('The event name'),
    start_date: z.string().describe('Start date in YYYY-MM-DD format'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
    workout_type: z.string().optional().describe('The workout type (e.g., Ride, Run, Swim)'),
    description: z.string().optional().describe('Event description'),
    moving_time: z.number().optional().describe('Moving time in seconds'),
    distance: z.number().optional().describe('Distance in meters'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await addEvent(args as any) }] };
});

server.registerTool('delete_event', {
  description: 'Delete an event from the athlete\'s calendar',
  inputSchema: {
    event_id: z.string().describe('The event ID to delete'),
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await deleteEvent(args as any) }] };
});

server.registerTool('get_wellness_data', {
  description: 'Get wellness data (fitness, fatigue, sleep, etc.) for an athlete from Intervals.icu',
  inputSchema: {
    athlete_id: z.string().optional().describe('The Intervals.icu athlete ID (optional, will use ATHLETE_ID from .env if not provided)'),
    api_key: z.string().optional().describe('The Intervals.icu API key (optional, will use API_KEY from .env if not provided)'),
    start_date: z.string().optional().describe('Start date in YYYY-MM-DD format (optional, defaults to 30 days ago)'),
    end_date: z.string().optional().describe('End date in YYYY-MM-DD format (optional, defaults to today)'),
  }
}, async (args) => {
  return { content: [{ type: 'text', text: await getWellnessData(args as any) }] };
});

// Start the server
async function main() {
  const config = getConfig();
  
  // Log configuration (without sensitive data)
  console.error('Starting Intervals.icu MCP Server...');
  console.error(`API Base URL: ${config.intervalsApiBaseUrl}`);
  console.error(`Athlete ID configured: ${config.athleteId ? 'Yes' : 'No'}`);
  console.error(`API Key configured: ${config.apiKey ? 'Yes' : 'No'}`);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  console.error('Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
