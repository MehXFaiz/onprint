/**
 * API Client scaffold for future Node.js backend integration.
 * Phase 1: No backend is connected; requests return a structured pending-integration response.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export class ApiNotConfiguredError extends Error {
  constructor(message = 'Backend API integration is not configured in Phase 1.') {
    super(message);
    this.name = 'ApiNotConfiguredError';
    this.code = 'PHASE_1_NOT_CONFIGURED';
  }
}

export async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new ApiNotConfiguredError(
      `Endpoint "${endpoint}" is awaiting Node.js API integration.`
    );
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
