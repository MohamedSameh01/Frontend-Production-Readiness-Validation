'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/endpoints';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function VerifyPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const token = searchParams.get('token');

        if (!token) {
            setStatus('error');
            setMessage('Verification token is missing');
            return;
        }

        verifyToken(token);
    }, [searchParams]);

    const verifyToken = async (token: string) => {
        setStatus('loading');

        try {
            const response = await authApi.verifyToken({ token });
            setStatus('success');
            setMessage(response.message || 'Verification successful!');

            // Auto-redirect to login after 2 seconds
            setTimeout(() => {
                router.push('/login');
            }, 2000);
        } catch (error) {
            setStatus('error');
            setMessage(error instanceof Error ? error.message : 'Verification failed');
        }
    };

    const handleResendVerification = () => {
        const token = searchParams.get('token');
        if (token) {
            verifyToken(token);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                    {/* Loading State */}
                    {status === 'loading' && (
                        <>
                            <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Verifying...
                            </h2>
                            <p className="text-gray-600">
                                Please wait while we verify your account
                            </p>
                        </>
                    )}

                    {/* Success State */}
                    {status === 'success' && (
                        <>
                            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Verification Successful!
                            </h2>
                            <p className="text-gray-600 mb-4">{message}</p>
                            <div className="bg-green-50 border border-green-200 rounded p-3 text-green-700 text-sm">
                                Redirecting to login page...
                            </div>
                        </>
                    )}

                    {/* Error State */}
                    {status === 'error' && (
                        <>
                            <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Verification Failed
                            </h2>
                            <p className="text-gray-600 mb-6">{message}</p>

                            <button
                                onClick={handleResendVerification}
                                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                            >
                                Resend Verification
                            </button>

                            <button
                                onClick={() => router.push('/login')}
                                className="w-full mt-3 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                            >
                                Go to Login
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}