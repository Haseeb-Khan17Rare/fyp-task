"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Teacher {
  name?: string;
}

interface ClassItem {
  class_name?: string;
  section?: string;
}

interface Course {
  id: number;
  course_name: string;
  course_code?: string;
  total_marks?: number;
  status?: boolean;
  Teacher?: Teacher;
  Class?: ClassItem;
}

export default function StudentCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const getAuthHeaders = () => {
    const token = Cookies.get("token");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const userCookie = Cookies.get("user");

        if (!userCookie) {
          setLoading(false);
          return;
        }

        const user = JSON.parse(userCookie);
        const studentId = user.studentId || user.id;

        const res = await fetch(`${API_URL}/course/student/${studentId}`, {
          headers: getAuthHeaders(),
        });

        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {
          setCourses(data.data);
        } else {
          setCourses([]);
        }
      } catch (error) {
        console.log("FETCH COURSES ERROR:", error);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-9 w-48 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-3 h-5 w-72 animate-pulse rounded bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="mt-5 h-6 w-3/4 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                <div className="mt-6 space-y-3">
                  <div className="h-12 rounded-xl bg-slate-100" />
                  <div className="h-12 rounded-xl bg-slate-100" />
                  <div className="h-12 rounded-xl bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Academic Courses
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Courses
            </h1>

            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              View all courses assigned to your class.
            </p>
          </div>

          {/* Course Count */}
          <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
              </svg>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Courses
              </p>
              <p className="text-xl font-bold text-slate-900">
                {courses.length}
              </p>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {courses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center shadow-sm sm:py-20">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
              </svg>
            </div>

            <h2 className="mt-5 text-lg font-semibold text-slate-800">
              No Courses Assigned
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              There are currently no courses assigned to your student
              account. Please contact your administration if you think this
              is incorrect.
            </p>
          </div>
        ) : (
          /* Courses Grid */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => {
              const teacherName =
                course.Teacher?.name || "Not Assigned";

              const className = course.Class
                ? `${course.Class.class_name || ""}${
                    course.Class.section
                      ? ` - ${course.Class.section}`
                      : ""
                  }`
                : "Not Assigned";

              const isActive = Boolean(course.status);

              return (
                <div
                  key={course.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  {/* Card Top */}
                  <div className="border-b border-slate-100 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-sm">
                          {course.course_name
                            ? course.course_name.charAt(0).toUpperCase()
                            : "C"}
                        </div>

                        <div className="min-w-0">
                          <h2 className="break-words text-base font-bold leading-6 text-slate-900 sm:text-lg">
                            {course.course_name}
                          </h2>

                          <p className="mt-0.5 break-all text-xs font-medium text-slate-500">
                            {course.course_code || "No Course Code"}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                            : "bg-red-50 text-red-700 ring-1 ring-red-100"
                        }`}
                      >
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="space-y-3">

                      {/* Teacher */}
                      <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                          {teacherName.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Instructor
                          </p>
                          <p className="break-words text-sm font-semibold text-slate-800">
                            {teacherName}
                          </p>
                        </div>
                      </div>

                      {/* Class */}
                      <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M3 21h18" />
                            <path d="M5 21V7l7-4 7 4v14" />
                            <path d="M9 21v-4h6v4" />
                          </svg>
                        </div>

                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Class
                          </p>
                          <p className="break-words text-sm font-semibold text-slate-800">
                            {className}
                          </p>
                        </div>
                      </div>

                      {/* Marks */}
                      <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 3v18" />
                            <path d="M5 8h14" />
                            <path d="M5 16h14" />
                          </svg>
                        </div>

                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Total Marks
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {course.total_marks ?? "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                          Course Status
                        </span>

                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isActive
                                ? "bg-emerald-500"
                                : "bg-red-500"
                            }`}
                          />

                          <span
                            className={`text-xs font-semibold ${
                              isActive
                                ? "text-emerald-700"
                                : "text-red-700"
                            }`}
                          >
                            {isActive
                              ? "Currently Active"
                              : "Currently Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}