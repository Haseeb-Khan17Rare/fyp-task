'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Cookies from 'js-cookie';
import API_URL from '@/config/api';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('error');
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        Cookies.set('token', data.token, { expires: 1 });
        Cookies.set('user', JSON.stringify(data.user), { expires: 1 });

        setMessageType('success');
        setMessage('✓ Login Successful! Redirecting...');

        setTimeout(() => {
          if (data.user.role === 'admin') {
            router.push('/admin/dashboard');
          } else if (data.user.role === 'teacher') {
            router.push('/teacher/dashboard');
          } else {
            router.push('/student');
          }
        }, 1000);
      } else {
        setMessageType('error');
        setMessage(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Error:', error);

      setMessageType('error');
      setMessage(
        'Something went wrong. Please check your backend server.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-dvh w-full bg-gradient-to-br from-indigo-50 via-blue-50 to-indigo-100 overflow-y-auto px-4 py-6 flex flex-col items-center justify-start">
      <div className="w-full max-w-md my-auto">
        {/* Logo / Header */}
        <header className="mb-3 text-center">
          <div className="mb-2 flex justify-center">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-700 p-2 shadow-md">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
            Madrassa
          </h1>
          <p className="text-[11px] text-gray-600">Management System</p>
        </header>

        {/* Login Card */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-xl sm:rounded-3xl">
          <div className="p-4 sm:p-6">
            {/* Welcome */}
            <div className="mb-3">
              <h2 className="text-base font-bold tracking-tight text-gray-900 sm:text-lg">
                Welcome Back
              </h2>
              <p className="text-[11px] text-gray-600">
                Sign in to your account to continue
              </p>
            </div>

            {/* Alert */}
            {message && (
              <div
                role="alert"
                aria-live="polite"
                className={`mb-3 rounded-xl border p-2.5 text-xs font-medium ${
                  messageType === 'success'
                    ? 'border-green-200 bg-green-50 text-green-700'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                <div className="flex items-start gap-2">
                  {messageType === 'success' ? (
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 001.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  <span className="min-w-0 break-words">{message}</span>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-[11px] font-semibold text-gray-700"
                >
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3 py-2 pr-9 text-xs outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-[11px] font-semibold text-gray-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-3 py-2 pr-9 text-xs outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex h-9 w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 text-xs font-semibold text-white transition duration-200 hover:from-indigo-700 hover:to-indigo-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-2 text-[11px] text-gray-500">or</span>
              </div>
            </div>

            {/* Register */}
            <p className="mb-1.5 text-center text-[11px] text-gray-600">
              Don't have an account?
            </p>

            <Link
              href="/register"
              className="flex h-9 w-full items-center justify-center rounded-xl border-2 border-indigo-600 px-4 text-center text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-indigo-100 sm:h-10"
            >
              Create Account
            </Link>
          </div>

          {/* Footer - Completely Visible */}
          <footer className="border-t border-gray-100 bg-gray-50 px-4 py-3 text-center">
            <p className="text-[11px] text-gray-500">
              © 2026 Madrassa Management System. All rights reserved.
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}