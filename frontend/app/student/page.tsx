"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const quickActions = [
  {
    href: "/student/courses",
    title: "My Courses",
    description: "View your enrolled subjects and courses.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    href: "/student/attendance",
    title: "Attendance",
    description: "Track your daily and monthly attendance.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    href: "/student/results",
    title: "Academic Results",
    description: "Review marks, grades, and examination results.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h8.586A2 2 0 0117 3.586L19.414 6A2 2 0 0120 7.414V17a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    href: "/student/profile",
    title: "My Profile",
    description: "Manage your personal and account information.",
    icon: (
      <svg
        className="h-6 w-6"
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
    ),
  },
];

const stats = [
  {
    label: "Enrolled Courses",
    value: "—",
    caption: "Current semester",
    iconClass: "bg-blue-50 text-blue-600",
    icon: (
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
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    label: "Attendance",
    value: "—",
    caption: "Overall attendance",
    iconClass: "bg-emerald-50 text-emerald-600",
    icon: (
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
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    label: "Average Grade",
    value: "—",
    caption: "Current performance",
    iconClass: "bg-amber-50 text-amber-600",
    icon: (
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
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"
        />
      </svg>
    ),
  },
  {
    label: "Profile Status",
    value: "—",
    caption: "Account information",
    iconClass: "bg-violet-50 text-violet-600",
    icon: (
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
          d="M5.121 17.804A7 7 0 0112 14a7 7 0 016.879 3.804M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export default function StudentPage() {
  const [userName, setUserName] = useState("Student");
  const router = useRouter();

  useEffect(() => {
    const userCookie = Cookies.get("user");

    if (userCookie) {
      try {
        const parsedUser = JSON.parse(userCookie);

        setUserName(
          parsedUser.full_name ||
            parsedUser.name ||
            parsedUser.username ||
            "Student"
        );
      } catch (error) {
        console.error("Error parsing user cookie:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove("user");
    Cookies.remove("token");
    router.push("/login");
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f6f8fc]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">

        {/* TOP BAR */}
        <header className="mb-5 flex min-w-0 items-center justify-between gap-4 sm:mb-7">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-blue-600 shadow-sm" />

            <span className="truncate text-sm font-bold tracking-wide text-slate-800 sm:text-base">
              AKTI Portal
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 shadow-sm transition hover:border-red-300 hover:bg-red-50 active:scale-[0.98] sm:px-4 sm:text-sm"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>

            <span>Logout</span>
          </button>
        </header>

        {/* WELCOME HERO */}
        <section className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111c44] via-[#172b68] to-[#2349a0] shadow-[0_20px_50px_-20px_rgba(30,64,175,0.45)] sm:mb-7 sm:rounded-3xl">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
            <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-indigo-300/10 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-blue-300/5 blur-3xl" />
          </div>

          <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center lg:gap-10 lg:p-10">

            {/* Welcome Text */}
            <div className="min-w-0">
              <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100 backdrop-blur-md">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />

                <span className="truncate">
                  Student Portal
                </span>
              </div>

              <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Welcome back,
                <span className="mt-1 block break-words sm:inline sm:ml-2">
                  {userName}!
                </span>{" "}
                <span className="inline-block">👋</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/90 sm:text-base">
                Stay connected with your academic journey. Access your
                courses, attendance, results, and profile from one place.
              </p>
            </div>

            {/* SESSION CARD */}
            <div className="w-full lg:w-auto">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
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
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-blue-200">
                      Academic Session
                    </p>

                    <p className="mt-0.5 truncate font-semibold text-white">
                      Current Session
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KPI SECTION */}
        <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mb-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.2)] transition hover:shadow-md sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.label}
                  </p>

                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.iconClass}`}
                >
                  {stat.icon}
                </div>
              </div>

              <p className="mt-2 truncate text-[11px] text-slate-400 sm:text-xs">
                {stat.caption}
              </p>
            </div>
          ))}
        </section>

        {/* MAIN GRID */}
        <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.8fr)]">

          {/* LEFT SIDE */}
          <section className="min-w-0">
            <div className="mb-4 sm:mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                Quick Access
              </p>

              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Student Services
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {quickActions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_18px_40px_-20px_rgba(30,64,175,0.3)] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:p-6"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-indigo-600 ring-1 ring-slate-100 transition-all duration-300 group-hover:bg-indigo-50 group-hover:ring-indigo-100">
                        {item.icon}
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all duration-300 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                        →
                      </div>
                    </div>

                    <h3 className="mt-5 break-words text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
                      Open section

                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* RIGHT SIDE */}
          <aside className="min-w-0 space-y-6">

            {/* ACADEMIC PROGRESS */}
            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)] sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">
                    Overview
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Academic Progress
                  </h2>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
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
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-6 space-y-5">

                {/* Attendance */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-600">
                      Attendance
                    </span>

                    <span className="text-xs font-semibold text-slate-400">
                      —
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-0 rounded-full bg-emerald-500" />
                  </div>
                </div>

                {/* Performance */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-600">
                      Academic Performance
                    </span>

                    <span className="text-xs font-semibold text-slate-400">
                      —
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-0 rounded-full bg-indigo-500" />
                  </div>
                </div>

                {/* Profile */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-600">
                      Profile Completion
                    </span>

                    <span className="text-xs font-semibold text-slate-400">
                      —
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-0 rounded-full bg-violet-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* RECENT ACTIVITY */}
            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)] sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">
                    Updates
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Recent Activity
                  </h2>
                </div>

                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                  Latest
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-7 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-100">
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
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-600">
                  No recent activity
                </p>

                <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Your latest academic updates will appear here.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* FOOTER NOTICE */}
        <div className="mt-6 flex min-w-0 flex-col gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-4 sm:mt-8 sm:flex-row sm:items-center sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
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
                d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800">
              Your academic journey, all in one place.
            </p>

            <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
              Keep your attendance, courses, results, and profile up to date.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}