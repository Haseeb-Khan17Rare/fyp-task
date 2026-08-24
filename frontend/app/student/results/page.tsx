"use client";

import { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Result {
  id: number;
  student_id: number;
  marks_obtained: number | string;
  remarks?: string;
  Exam?: {
    exam_name?: string;
    exam_date?: string;
    total_marks?: number | string;
  };
}

export default function StudentResultPage() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeaders = () => {
    const token = Cookies.get("token");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchResults = async () => {
    try {
      setError("");

      const userCookie = Cookies.get("user");

      if (!userCookie) {
        setError("Please login to view your results.");
        return;
      }

      const user = JSON.parse(userCookie);
      const studentId = user.studentId || user.id;

      if (!studentId) {
        setError("Student information not found.");
        return;
      }

      const res = await fetch(`${API_URL}/result/all`, {
        headers: getAuthHeaders(),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch results.");
      }

      const data = await res.json();

      const allResults = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      const myResults = allResults.filter(
        (item: Result) => item.student_id === Number(studentId)
      );

      setResults(myResults);
    } catch (error) {
      console.error("RESULT ERROR:", error);
      setError("Unable to load your results. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  /* =========================
     RESULT SUMMARY
  ========================= */

  const summary = useMemo(() => {
    let totalMarks = 0;
    let obtainedMarks = 0;

    results.forEach((result) => {
      totalMarks += Number(result.Exam?.total_marks || 0);
      obtainedMarks += Number(result.marks_obtained || 0);
    });

    const percentage =
      totalMarks > 0
        ? Math.round((obtainedMarks / totalMarks) * 100)
        : 0;

    return {
      totalExams: results.length,
      totalMarks,
      obtainedMarks,
      percentage,
    };
  }, [results]);

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <main className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="animate-pulse space-y-5">
            <div className="h-8 w-48 rounded-lg bg-slate-200" />
            <div className="h-24 rounded-2xl bg-slate-200" />

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="h-28 rounded-2xl bg-slate-200" />
              <div className="h-28 rounded-2xl bg-slate-200" />
              <div className="h-28 rounded-2xl bg-slate-200" />
              <div className="h-28 rounded-2xl bg-slate-200" />
            </div>

            <div className="h-72 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </main>
    );
  }

  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <main className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-5xl items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M12 9v4m0 4h.01M10.3 3.5h3.4L21 17.2a2 2 0 01-1.73 3H4.73A2 2 0 013 17.2L10.3 3.5z"
                />
              </svg>
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Unable to Load Results
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {error}
            </p>

            <button
              onClick={() => {
                setLoading(true);
                fetchResults();
              }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-full bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">

        {/* =========================
            PAGE HEADER
        ========================= */}

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
            Academic
          </p>

          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                My Results
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                View your examination performance and academic results.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-slate-600">
                Academic Record
              </span>
            </div>
          </div>
        </div>

        {/* =========================
            SUMMARY HERO
        ========================= */}

        <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111c44] via-[#172b68] to-[#2850aa] p-5 shadow-[0_20px_45px_-25px_rgba(30,64,175,0.5)] sm:p-7">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-200">
                  Performance Overview
                </p>

                <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  Your Academic Performance
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
                  A quick overview of your examination results and overall
                  marks.
                </p>
              </div>

              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur-md">
                <span className="text-2xl font-bold text-white">
                  {summary.percentage}%
                </span>

                <span className="text-[10px] font-medium text-blue-200">
                  Overall
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            SUMMARY CARDS
        ========================= */}

        <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <SummaryCard
            label="Total Exams"
            value={summary.totalExams}
            caption="Examinations"
            color="blue"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.8}
                  d="M9 5h6M9 3h6a1 1 0 011 1v1h2a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h2V4a1 1 0 011-1z"
                />
              </svg>
            }
          />

          <SummaryCard
            label="Total Marks"
            value={summary.totalMarks}
            caption="Maximum marks"
            color="violet"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.8}
                  d="M12 6v12m-4-8h8m-9 8h10M7 3h10"
                />
              </svg>
            }
          />

          <SummaryCard
            label="Obtained Marks"
            value={summary.obtainedMarks}
            caption="Marks achieved"
            color="emerald"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.8}
                  d="M5 12l4 4L19 6"
                />
              </svg>
            }
          />

          <SummaryCard
            label="Percentage"
            value={`${summary.percentage}%`}
            caption="Overall performance"
            color="amber"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={1.8}
                  d="M8 15l8-8M8.5 8h.01M15.5 15h.01"
                />
              </svg>
            }
          />
        </section>

        {/* =========================
            RESULTS TABLE
        ========================= */}

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_-15px_rgba(15,23,42,0.25)]">

          {/* Table Header */}
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Examination Results
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Detailed record of your examination performance.
              </p>
            </div>

            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
              {results.length} {results.length === 1 ? "Result" : "Results"}
            </span>
          </div>

          {results.length === 0 ? (
            /* Empty State */
            <div className="px-5 py-16 text-center sm:px-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth={1.8}
                    d="M9 12h6m-6 4h4m4 5H7a2 2 0 01-2-2V5a2 2 0 012-2h6.586A2 2 0 0115 3.586L19.414 8A2 2 0 0120 9.414V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-700">
                No Results Found
              </h3>

              <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
                Your examination results will appear here once they are
                published.
              </p>
            </div>
          ) : (
            /* Responsive Table */
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80">
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Exam
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Date
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Total Marks
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Obtained
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Percentage
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Remarks
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {results.map((item) => {
                    const total = Number(item.Exam?.total_marks || 0);
                    const obtained = Number(item.marks_obtained || 0);

                    const percentage =
                      total > 0
                        ? Math.round((obtained / total) * 100)
                        : 0;

                    return (
                      <tr
                        key={item.id}
                        className="group transition-colors hover:bg-slate-50/80"
                      >
                        {/* Exam */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                              <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeWidth={1.8}
                                  d="M9 5h6M9 3h6a1 1 0 011 1v1h2a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h2V4a1 1 0 011-1z"
                                />
                              </svg>
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                {item.Exam?.exam_name || "N/A"}
                              </p>

                              <p className="mt-0.5 text-[11px] text-slate-400">
                                Examination
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Date */}
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {item.Exam?.exam_date
                            ? item.Exam.exam_date.split("T")[0]
                            : "N/A"}
                        </td>

                        {/* Total */}
                        <td className="px-5 py-4">
                          <span className="text-sm font-medium text-slate-700">
                            {total || "N/A"}
                          </span>
                        </td>

                        {/* Obtained */}
                        <td className="px-5 py-4">
                          <span className="text-sm font-bold text-slate-900">
                            {obtained}
                          </span>
                        </td>

                        {/* Percentage */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                percentage >= 80
                                  ? "bg-emerald-50 text-emerald-700"
                                  : percentage >= 60
                                  ? "bg-blue-50 text-blue-700"
                                  : percentage >= 50
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-red-50 text-red-700"
                              }`}
                            >
                              {percentage}%
                            </span>
                          </div>
                        </td>

                        {/* Remarks */}
                        <td className="max-w-[220px] px-5 py-4">
                          <p className="truncate text-sm text-slate-500">
                            {item.remarks || "No Remarks"}
                          </p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Bottom Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 sm:p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth={1.8}
                d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
              />
            </svg>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-700">
              Keep track of your academic progress.
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Results are displayed based on the examinations recorded for
              your student account.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

/* =========================
   SUMMARY CARD
========================= */

function SummaryCard({
  label,
  value,
  caption,
  color,
  icon,
}: {
  label: string;
  value: string | number;
  caption: string;
  color: "blue" | "violet" | "emerald" | "amber";
  icon: React.ReactNode;
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.2)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-500 sm:text-sm">
            {label}
          </p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles[color]}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-2 truncate text-[11px] text-slate-400 sm:text-xs">
        {caption}
      </p>
    </div>
  );
}