"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Attendance {
  id: number;
  student_id: number;
  class_id?: number;
  attendance_date?: string;
  status: string;
  Class?: {
    id: number;
    class_name: string;
    section: string;
  };
}

export default function StudentAttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // AUTH HEADERS
  // =========================
  const getAuthHeaders = () => {
    const token = Cookies.get("token");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  // =========================
  // FETCH ATTENDANCE
  // =========================
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const user = JSON.parse(Cookies.get("user") || "{}");
      const studentId = user.studentId || user.id;

      if (!studentId) {
        setError("Student information not found.");
        setAttendance([]);
        return;
      }

      const res = await fetch(`${API_URL}/attendance/all`, {
        headers: getAuthHeaders(),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch attendance");
      }

      const result = await res.json();

      if (result.success && Array.isArray(result.data)) {
        const myAttendance = result.data.filter(
          (item: Attendance) =>
            item.student_id === Number(studentId)
        );

        setAttendance(myAttendance);
      } else if (Array.isArray(result.data)) {
        const myAttendance = result.data.filter(
          (item: Attendance) =>
            item.student_id === Number(studentId)
        );

        setAttendance(myAttendance);
      } else if (Array.isArray(result)) {
        const myAttendance = result.filter(
          (item: Attendance) =>
            item.student_id === Number(studentId)
        );

        setAttendance(myAttendance);
      } else {
        setAttendance([]);
      }
    } catch (error) {
      console.error("FETCH ATTENDANCE ERROR:", error);
      setError("Unable to load attendance records.");
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // =========================
  // STATUS STYLE
  // =========================
  const getStatusStyle = (status: string) => {
    const normalizedStatus = status?.toLowerCase();

    if (normalizedStatus === "present") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (normalizedStatus === "absent") {
      return "bg-red-50 text-red-700 border-red-200";
    }

    if (normalizedStatus === "late") {
      return "bg-amber-50 text-amber-700 border-amber-200";
    }

    return "bg-gray-50 text-gray-700 border-gray-200";
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <div className="animate-pulse space-y-5">
              <div className="h-7 bg-gray-200 rounded w-48" />
              <div className="h-4 bg-gray-200 rounded w-72" />

              <div className="space-y-3 pt-4">
                <div className="h-12 bg-gray-100 rounded" />
                <div className="h-12 bg-gray-100 rounded" />
                <div className="h-12 bg-gray-100 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================
  // MAIN UI
  // =========================
  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* =========================
            HEADER
        ========================== */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              My Attendance
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View your complete attendance records
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
            <p className="text-xs text-gray-500">
              Total Records
            </p>

            <p className="text-xl font-bold text-gray-900">
              {attendance.length}
            </p>
          </div>
        </div>

        {/* =========================
            ERROR
        ========================== */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* =========================
            DESKTOP TABLE
        ========================== */}
        <div className="hidden md:block bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

          <div className="px-5 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Attendance Records
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your daily attendance history
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    #
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Date
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Class
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {attendance.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                          <span className="text-xl">📋</span>
                        </div>

                        <p className="font-medium text-gray-700">
                          No Attendance Records
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          Your attendance records will appear here.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  attendance.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-4 text-sm text-gray-500">
                        {index + 1}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-900">
                        {item.attendance_date
                          ? item.attendance_date.split("T")[0]
                          : "-"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700">
                        {item.Class
                          ? `${item.Class.class_name} - ${item.Class.section}`
                          : item.class_id || "N/A"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold capitalize ${getStatusStyle(
                            item.status
                          )}`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* =========================
            MOBILE CARDS
        ========================== */}
        <div className="md:hidden space-y-3">

          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Attendance Records
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your daily attendance history
            </p>
          </div>

          {attendance.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <span className="text-xl">📋</span>
              </div>

              <p className="font-medium text-gray-700">
                No Attendance Records
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Your attendance records will appear here.
              </p>
            </div>
          ) : (
            attendance.map((item, index) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4"
              >
                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 mb-1">
                      Record #{index + 1}
                    </p>

                    <h3 className="font-semibold text-gray-900 truncate">
                      {item.Class
                        ? `${item.Class.class_name} - ${item.Class.section}`
                        : item.class_id || "Class N/A"}
                    </h3>
                  </div>

                  <span
                    className={`shrink-0 inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold capitalize ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                      Attendance Date
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {item.attendance_date
                        ? item.attendance_date.split("T")[0]
                        : "-"}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}