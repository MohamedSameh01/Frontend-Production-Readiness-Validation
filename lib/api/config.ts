/**
 * API Configuration
 * Centralized API configuration using environment variables
 */

export const API_CONFIG = {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    env: process.env.NEXT_PUBLIC_ENV || 'development',
} as const;

/**
 * Validates that required environment variables are set
 */
export function validateEnvConfig(): void {
    if (!process.env.NEXT_PUBLIC_API_URL) {
        console.warn('NEXT_PUBLIC_API_URL is not set. Using default.');
    }
}

export default API_CONFIG;