"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Students", path: "/admin/students" },
    { name: "Teachers", path: "/admin/teachers" },
    { name: "Courses", path: "/admin/courses" },
    { name: "Classes", path: "/admin/class" },
    { name: "Departments", path: "/admin/departments" },
    { name: "Attendance", path: "/admin/attendance" },
    { name: "Exams", path: "/admin/exams" },
    { name: "Results", path: "/admin/results" },
    { name: "Profile", path: "/admin/profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/admin/dashboard") {
      return pathname === path;
    }

    return pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ================= MOBILE OVERLAY ================= */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-72 flex-col
          bg-slate-900 text-white
          shadow-2xl
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:shadow-none
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 px-5">
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              Admin Portal
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">
              Management System
            </p>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    group flex items-center rounded-lg
                    px-4 py-3
                    text-sm font-medium
                    transition-all duration-200
                    ${
                      active
                        ? "bg-blue-600 text-white shadow-md shadow-blue-900/30"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }
                  `}
                >
                  {/* Menu Icon */}
                  <span
                    className={`
                      mr-3 flex h-2 w-2 shrink-0 rounded-full
                      ${
                        active
                          ? "bg-white"
                          : "bg-slate-600 group-hover:bg-blue-400"
                      }
                    `}
                  />

                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Sidebar Bottom */}
        <div className="shrink-0 border-t border-slate-800 p-4">
          <div className="rounded-lg bg-slate-800 px-4 py-3">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Administrator
            </p>
          </div>
        </div>
      </aside>

      {/* ================= MAIN WRAPPER ================= */}
      <div className="min-h-screen lg:pl-72">
        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 lg:hidden"
              aria-label="Open sidebar"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Header Title */}
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-gray-800 sm:text-lg">
                University Management System
              </h2>
            </div>
          </div>

          {/* Admin Badge */}
          <div className="ml-3 flex shrink-0 items-center gap-2">
            <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600 sm:flex">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                Admin
              </p>
              <p className="text-xs text-gray-500">
                Administrator
              </p>
            </div>

            <span className="text-sm font-semibold text-gray-700 sm:hidden">
              Admin
            </span>
          </div>
        </header>

        {/* ================= MAIN CONTENT ================= */}
        <main className="min-h-[calc(100vh-4rem)] overflow-x-hidden p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}