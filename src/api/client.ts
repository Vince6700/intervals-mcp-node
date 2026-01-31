/**
 * API client for Intervals.icu MCP Server.
 * 
 * This module handles all HTTP communication with the Intervals.icu API,
 * including request management, error handling, and authentication.
 */

import axios, { AxiosError, AxiosInstance } from 'axios';
import { getConfig } from '../config.js';
import type { ApiError, RequestParams } from '../types.js';

let axiosInstance: AxiosInstance | null = null;

/**
 * Get or create the Axios instance for making API requests.
 */
export function getAxiosInstance(): AxiosInstance {
  if (!axiosInstance) {
    const config = getConfig();
    axiosInstance = axios.create({
      baseURL: config.intervalsApiBaseUrl,
      headers: {
        'User-Agent': config.userAgent,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
  }
  return axiosInstance;
}

/**
 * Reset the Axios instance (useful for testing).
 */
export function resetAxiosInstance(): void {
  axiosInstance = null;
}

/**
 * Make a request to the Intervals.icu API.
 */
export async function makeIntervalsRequest<T = any>(
  url: string,
  apiKey: string | null | undefined,
  params?: RequestParams,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: any
): Promise<T | ApiError> {
  const config = getConfig();
  const keyToUse = apiKey || config.apiKey;

  if (!keyToUse) {
    return {
      error: 'API_KEY is required',
      message: 'API_KEY must be provided either as a parameter or in environment variables.',
    };
  }

  const instance = getAxiosInstance();

  try {
    const response = await instance.request({
      url,
      method,
      params,
      data,
      headers: {
        Authorization: `Basic ${Buffer.from(`API_KEY:${keyToUse}`).toString('base64')}`,
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      
      if (axiosError.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const statusCode = axiosError.response.status;
        const responseData = axiosError.response.data as any;

        let errorMessage = `HTTP ${statusCode}`;
        
        if (statusCode === 401) {
          errorMessage = 'Authentication failed. Please check your API key.';
        } else if (statusCode === 403) {
          errorMessage = 'Access forbidden. You may not have permission to access this resource.';
        } else if (statusCode === 404) {
          errorMessage = 'Resource not found.';
        } else if (statusCode === 429) {
          errorMessage = 'Rate limit exceeded. Please try again later.';
        } else if (statusCode >= 500) {
          errorMessage = 'Intervals.icu server error. Please try again later.';
        }

        if (responseData?.message) {
          errorMessage += `: ${responseData.message}`;
        } else if (responseData?.error) {
          errorMessage += `: ${responseData.error}`;
        }

        return {
          error: 'API request failed',
          message: errorMessage,
          statusCode,
        };
      } else if (axiosError.request) {
        // The request was made but no response was received
        return {
          error: 'Network error',
          message: 'No response received from Intervals.icu API. Please check your internet connection.',
        };
      }
    }

    // Something else happened
    return {
      error: 'Request failed',
      message: (error as Error).message || 'An unexpected error occurred',
    };
  }
}
