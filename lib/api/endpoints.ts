/**
 * API Endpoints
 * Type-safe API endpoint functions
 */

import apiClient from "./client";

// Types
export interface AnalyticsParams {
    time?: string;
    category?: string;
    status?: string;
    [key: string]: string | number | boolean | undefined;
}

export interface AnalyticsData {
    metrics: {
        totalRevenue: number;
        activeUsers: number;
        conversionRate: number;
        averageOrderValue: number;
    };
    chartData: Array<{
        date: string;
        value: number;
        category?: string;
    }>;
}

export interface VerifyTokenPayload {
    token: string;
}

export interface PasswordResetRequestPayload {
    email: string;
}

export interface PasswordResetConfirmPayload {
    token: string;
    password: string;
}

export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
}

// API Functions
export const analyticsApi = {
    /**
     * Fetch analytics data with filters
     */
    getAnalytics: (params: AnalyticsParams) =>
        apiClient<AnalyticsData>('/api/analytics', {
            method: 'GET',
            params,
        }),
};

export const authApi = {
    /**
     * Verify email/phone token
     */
    verifyToken: (payload: VerifyTokenPayload) =>
        apiClient<ApiResponse>('/auth/verify', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    /**
     * Request password reset
     */
    requestPasswordReset: (payload: PasswordResetRequestPayload) =>
        apiClient<ApiResponse>('/auth/password-reset-request', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    /**
     * Confirm password reset
     */
    confirmPasswordReset: (payload: PasswordResetConfirmPayload) =>
        apiClient<ApiResponse>('/auth/password-reset-confirm', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),
};