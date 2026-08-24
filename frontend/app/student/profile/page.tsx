"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface ClassInfo {
  id: number;
  class_name: string;
  section: string;
}

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  father_name: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  Class?: ClassInfo;
}

export default function StudentProfile() {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudentProfile = async () => {
      try {
        const userCookie = Cookies.get("user");

        if (!userCookie) {
          setError("Unauthorized: Please login first.");
          setLoading(false);
          return;
        }

        const parsedUser = JSON.parse(userCookie);
        const studentId = parsedUser.studentId || parsedUser.id;

        if (!studentId) {
          setError("Student ID not found in session.");
          setLoading(false);
          return;
        }

        const token = Cookies.get("token");

        const headers = token
          ? { Authorization: `Bearer ${token}` }
          : {};

        const response = await axios.get(
          `${API_URL}/student/${studentId}`,
          { headers }
        );

        if (response.data) {
          setStudent(response.data.data || response.data);
        }
      } catch (err: any) {
        console.error("Error fetching profile:", err);
        setError(
          err.response?.data?.message || "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
  }, []);

  // Loading
  if (loading) {
    return (
      <main className="min-h-[calc(100vh-64px)] bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-5xl">
          <div className="animate-pulse">
            <div className="h-48 rounded-2xl bg-slate-200" />

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="h-32 rounded-2xl bg-slate-200" />
              <div className="h-32 rounded-2xl bg-slate-200" />
              <div className="h-32 rounded-2xl bg-slate-200" />
              <div className="h-32 rounded-2xl bg-slate-200" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Error
  if (error) {
    return (
      <main className="min-h-[calc(100vh-64px)] bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-5xl items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeWidth={1.8}
                  d="M12 9v4m0 4h.01M10.3 3.5h3.4L21 17.2a2 2 0 01-1.73 3H4.73A2 2 0 013 17.2L10.3 3.5z"
                />
              </svg>
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Unable to Load Profile
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {error}
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!student) {
    return (
      <main className="min-h-[calc(100vh-64px)] bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto flex min-h-[60vh] items-center justify-center">
          <div className="rounded-2xl bg-white px-6 py-8 text-center shadow-sm">
            <p className="text-sm text-slate-500">
              No student profile found.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const fullName =
    `${student.first_name || ""} ${student.last_name || ""}`.trim();

  const initials =
    `${student.first_name?.charAt(0) || ""}${student.last_name?.charAt(0) || ""}`
      .toUpperCase();

  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">

        {/* Page Heading */}
        <div className="mb-5 sm:mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
            Account
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View your personal and academic information.
          </p>
        </div>

        {/* Profile Hero */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#111c44] via-[#172b68] to-[#2850aa] shadow-[0_20px_45px_-25px_rgba(30,64,175,0.5)] sm:rounded-3xl">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-400/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-indigo-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between lg:p-8">

            {/* Student Identity */}
            <div className="flex min-w-0 items-center gap-4 sm:gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold text-white ring-1 ring-white/20 backdrop-blur-sm sm:h-20 sm:w-20 sm:text-2xl">
                {initials || "S"}
              </div>

              <div className="min-w-0">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-blue-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Student Account
                </div>

                <h2 className="truncate text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                  {fullName || "Student"}
                </h2>

                <p className="mt-1 text-sm text-blue-100/80">
                  Student ID: #{student.id}
                </p>
              </div>
            </div>

            {/* Class Badge */}
            <div className="w-full rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md md:w-auto md:min-w-[210px]">
              <p className="text-xs text-blue-200">
                Current Class
              </p>

              <p className="mt-1 text-base font-bold text-white">
                {student.Class
                  ? `${student.Class.class_name} - ${student.Class.section}`
                  : "Not Assigned"}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs text-blue-100/80">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Academic Status
              </div>
            </div>
          </div>
        </section>

        {/* Information Grid */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)]">
            <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Personal Information
                </h2>
                <p className="text-xs text-slate-500">
                  Basic student details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
              <InfoItem
                label="First Name"
                value={student.first_name}
              />

              <InfoItem
                label="Last Name"
                value={student.last_name}
              />

              <InfoItem
                label="Father's Name"
                value={student.father_name}
              />

              <InfoItem
                label="Gender"
                value={student.gender}
              />
            </div>
          </section>

          {/* Contact Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)]">
            <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Contact Information
                </h2>
                <p className="text-xs text-slate-500">
                  Your communication details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:p-6">
              <InfoItem
                label="Email Address"
                value={student.email || "N/A"}
                breakWords
              />

              <InfoItem
                label="Phone Number"
                value={student.phone || "N/A"}
              />
            </div>
          </section>
        </div>

        {/* Address */}
        <section className="mt-5 rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)]">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M17.657 16.657L13.414 21a2 2 0 01-2.828 0l-4.243-4.343a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeWidth={1.8}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Address
              </h2>
              <p className="text-xs text-slate-500">
                Residential information
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="break-words text-sm leading-7 text-slate-700 sm:text-base">
              {student.address || "No address provided"}
            </p>
          </div>
        </section>

        {/* Academic Information */}
        <section className="mt-5 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-blue-50 shadow-sm">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeWidth={1.8}
                      d="M5 12v5c0 1.5 3.134 3 7 3s7-1.5 7-3v-5"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">
                    Academic
                  </p>

                  <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                    Class Information
                  </h2>
                </div>
              </div>

              <div className="rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-indigo-100">
                <p className="text-[11px] font-medium text-slate-400">
                  Assigned Class
                </p>

                <p className="mt-0.5 text-sm font-bold text-indigo-700">
                  {student.Class
                    ? `${student.Class.class_name} - Section ${student.Class.section}`
                    : "Not Assigned"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-4 sm:h-6" />
      </div>
    </main>
  );
}

/* Reusable Information Item */
function InfoItem({
  label,
  value,
  breakWords = false,
}: {
  label: string;
  value?: string;
  breakWords?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
      <p className="text-xs font-medium text-slate-400">
        {label}
      </p>

      <p
        className={`mt-1.5 text-sm font-semibold text-slate-800 sm:text-base ${
          breakWords ? "break-all" : "break-words"
        }`}
      >
        {value || "N/A"}
      </p>
    </div>
  );
}