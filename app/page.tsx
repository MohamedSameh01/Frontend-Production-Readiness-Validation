import Link from 'next/link';
import { BarChart3, Lock, Mail, Key, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      title: 'Analytics Dashboard',
      description: 'View KPIs and charts with dynamic filters',
      icon: BarChart3,
      href: '/dashboard',
      color: 'bg-blue-500',
    },
    {
      title: 'Email Verification',
      description: 'Token-based verification flow with auto-redirect',
      icon: Mail,
      href: '/verify?token=demo-token-123',
      color: 'bg-green-500',
    },
    {
      title: 'Forgot Password',
      description: 'Request password reset via email',
      icon: Key,
      href: '/forgot-password',
      color: 'bg-purple-500',
    },
    {
      title: 'Reset Password',
      description: 'Confirm password reset with token',
      icon: Lock,
      href: '/reset-password?token=demo-reset-token',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Frontend Production Validation
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Sandbox Task - Authentication Flows & API Integration
          </p>
          <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
            Production-Ready Features
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
              >
                <div className="flex items-start">
                  <div className={`${feature.color} p-3 rounded-lg text-white mr-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{feature.description}</p>
                    <div className="flex items-center text-blue-600 font-medium text-sm">
                      <span>View Demo</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Technical Highlights */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Technical Implementation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">✅ Environment Config</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• NEXT_PUBLIC_* prefix for frontend vars</li>
                <li>• .env.local excluded from version control</li>
                <li>• Environment-based API configuration</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">✅ API Integration</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Centralized API client with error handling</li>
                <li>• Type-safe endpoint functions</li>
                <li>• Dynamic query parameter support</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">✅ State Management</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Loading, error, and empty states</li>
                <li>• Optimistic UI updates</li>
                <li>• Proper error boundaries</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">✅ Auth Flows</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Token extraction from URL params</li>
                <li>• Auto-redirect on success</li>
                <li>• Secure password handling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Built with Next.js 14, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}