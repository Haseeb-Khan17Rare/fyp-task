"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useState } from "react";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/student",
      icon: "grid",
    },
    {
      name: "My Courses",
      path: "/student/courses",
      icon: "book",
    },
    {
      name: "Attendance",
      path: "/student/attendance",
      icon: "check",
    },
    {
      name: "Results",
      path: "/student/results",
      icon: "result",
    },
    {
      name: "My Profile",
      path: "/student/profile",
      icon: "user",
    },
  ];

  const isActive = (path: string) => {
    if (path === "/student") {
      return pathname === "/student";
    }

    return pathname.startsWith(path);
  };

  const handleLogout = () => {
    Cookies.remove("user");
    Cookies.remove("token");

    router.push("/login");
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-50">

      {/* Mobile Overlay */}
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
          bg-slate-950 text-white
          shadow-2xl
          transition-transform duration-300
          lg:static lg:translate-x-0 lg:shadow-none
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">

          <div>
            <h1 className="text-xl font-bold tracking-wide">
              Student Portal
            </h1>

            <p className="mt-0.5 text-xs text-slate-400">
              University Management System
            </p>
          </div>

          {/* Close mobile sidebar */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5">

          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Student Menu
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
                    group flex items-center gap-3 rounded-xl
                    px-4 py-3
                    text-sm font-medium
                    transition-all duration-200
                    ${
                      active
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/30"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  {/* Icon */}
                  <span
                    className={`
                      flex h-9 w-9 shrink-0 items-center justify-center rounded-lg
                      ${
                        active
                          ? "bg-white/10"
                          : "bg-white/5 group-hover:bg-white/10"
                      }
                    `}
                  >
                    {item.icon === "grid" && (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth={1.8}
                          d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"
                        />
                      </svg>
                    )}

                    {item.icon === "book" && (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth={1.8}
                          d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 016.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"
                        />
                      </svg>
                    )}

                    {item.icon === "check" && (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth={1.8}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    )}

                    {item.icon === "result" && (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth={1.8}
                          d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h8.586A2 2 0 0117 3.586L19.414 6A2 2 0 0120 7.414V17a2 2 0 01-2 2z"
                        />
                      </svg>
                    )}

                    {item.icon === "user" && (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeWidth={1.8}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    )}
                  </span>

                  <span className="truncate">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* ================= SIDEBAR FOOTER ================= */}
        <div className="shrink-0 border-t border-white/10 p-4">

          <div className="mb-3 rounded-xl bg-white/5 px-4 py-3">
            <p className="text-[11px] text-slate-500">
              Account
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              Student
            </p>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 group-hover:bg-red-500/20">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.8}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </span>

            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">

          <div className="flex min-w-0 items-center gap-3">

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              ☰
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-slate-800 sm:text-lg">
                University Management System
              </h2>

              <p className="hidden text-xs text-slate-400 sm:block">
                Student Portal
              </p>
            </div>
          </div>

          {/* Header Profile */}
          <div className="flex shrink-0 items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Student
              </p>

              <p className="text-xs text-slate-400">
                Academic Account
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
              S
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}