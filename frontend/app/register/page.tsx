'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import API_URL from '@/config/api';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    email: '',
    password: '',
    role: 'student',
    father_name: '',
    phone: '',
    address: '',
    gender: 'Male',
    class_id: 1,
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('error');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessageType('success');
        setMessage('✓ Registration Successful! Redirecting...');
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      } else {
        setMessageType('error');
        setMessage(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessageType('error');
      setMessage('Something went wrong. Please check your backend server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-blue-50 to-indigo-100 py-2 px-4 flex flex-col justify-center items-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4 text-center text-white">
          <h1 className="text-base font-bold">Join Madrassa</h1>
          <p className="text-[11px] text-indigo-100">Create your account to get started</p>
        </div>

        <div className="p-5">
          {/* Alert Message */}
          {message && (
            <div
              className={`mb-3 p-2.5 rounded-lg text-xs font-medium ${
                messageType === 'success'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Role Selection */}
            <div>
              <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                Register As
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['student', 'teacher'].map((roleOption) => (
                  <label
                    key={roleOption}
                    className={`flex items-center justify-center p-2.5 border rounded-lg cursor-pointer text-xs font-medium transition ${
                      formData.role === roleOption
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={roleOption}
                      checked={formData.role === roleOption}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="capitalize">
                      {roleOption === 'student' ? '👤 Student' : '👨‍🏫 Teacher'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  placeholder="Muhammad Ali"
                  className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  placeholder="malik_ali"
                  className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            {/* Student Conditional Fields */}
            {formData.role === 'student' && (
              <div className="pt-2 border-t border-gray-200 space-y-2.5">
                <p className="text-[11px] font-bold text-indigo-900">Student Information</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Father's Name</label>
                    <input
                      type="text"
                      name="father_name"
                      value={formData.father_name}
                      onChange={handleChange}
                      placeholder="Father's name"
                      className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="03001234567"
                      className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Class ID</label>
                    <input
                      type="number"
                      name="class_id"
                      value={formData.class_id}
                      onChange={handleChange}
                      placeholder="1"
                      className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                    className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-xs bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-3 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs transition duration-200 shadow-md disabled:opacity-50"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-3 text-center border-t border-gray-100 ">
            <p className="text-[11px] text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}