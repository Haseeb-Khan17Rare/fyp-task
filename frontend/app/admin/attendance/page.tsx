"use client";

import Cookies from "js-cookie";
import { useEffect, useMemo, useState } from "react";
import API_URL from "@/config/api";

type AttendanceStatus = "Present" | "Absent" | "Leave";

type AttendanceForm = {
  student_id: string;
  class_id: string;
  attendance_date: string;
  status: AttendanceStatus;
};

export default function AttendancePage() {
  const initialForm: AttendanceForm = {
    student_id: "",
    class_id: "",
    attendance_date: new Date().toISOString().split("T")[0],
    status: "Present",
  };

  const [attendanceList, setAttendanceList] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);

  const [form, setForm] = useState<AttendanceForm>(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // =========================
  // Fetch Attendance
  // =========================
  const fetchAttendance = async () => {
    try {
      setLoading(true);

      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/attendance/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (result.success) {
        setAttendanceList(result.data || []);
      } else if (Array.isArray(result)) {
        setAttendanceList(result);
      } else {
        setAttendanceList([]);
      }
    } catch (error) {
      console.log("Attendance fetch error:", error);
      setAttendanceList([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Fetch Students
  // =========================
  const fetchStudents = async () => {
    try {
      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/student/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      setStudents(result.data || result || []);
    } catch (error) {
      console.log("Student fetch error:", error);
    }
  };

  // =========================
  // Fetch Classes
  // =========================
  const fetchClasses = async () => {
    try {
      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/class/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      setClasses(result.data || result || []);
    } catch (error) {
      console.log("Class fetch error:", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
    fetchStudents();
    fetchClasses();
  }, []);

  // =========================
  // Statistics
  // =========================
  const stats = useMemo(() => {
    const present = attendanceList.filter(
      (item) => item.status === "Present"
    ).length;

    const absent = attendanceList.filter(
      (item) => item.status === "Absent"
    ).length;

    const leave = attendanceList.filter(
      (item) => item.status === "Leave"
    ).length;

    return {
      total: attendanceList.length,
      present,
      absent,
      leave,
    };
  }, [attendanceList]);

  // =========================
  // Filter Attendance
  // =========================
  const filteredAttendance = useMemo(() => {
    return attendanceList.filter((item) => {
      const studentName = item.Student
        ? `${item.Student.first_name || ""} ${
            item.Student.last_name || ""
          }`.toLowerCase()
        : "";

      const className = item.Class
        ? `${item.Class.class_name || ""} ${
            item.Class.section || ""
          }`.toLowerCase()
        : "";

      const searchValue = search.toLowerCase();

      const matchesSearch =
        studentName.includes(searchValue) ||
        className.includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const itemDate = item.attendance_date
        ? item.attendance_date.split("T")[0]
        : "";

      const matchesDate =
        !dateFilter || itemDate === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [attendanceList, search, statusFilter, dateFilter]);

  // =========================
  // Create / Update
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const url =
        editId !== null
          ? `${API_URL}/attendance/update/${editId}`
          : `${API_URL}/attendance/create`;

      const method = editId !== null ? "PUT" : "POST";

      const token = Cookies.get("token");

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          student_id: Number(form.student_id),
          class_id: Number(form.class_id),
          attendance_date: form.attendance_date,
          status: form.status,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        alert(
          editId !== null
            ? "Attendance updated successfully"
            : "Attendance marked successfully"
        );

        setForm(initialForm);
        setEditId(null);

        await fetchAttendance();
      } else {
        alert(
          result.error ||
            result.message ||
            "Operation failed"
        );
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // Edit
  // =========================
  const handleEdit = (item: any) => {
    setEditId(item.id);

    setForm({
      student_id: String(item.student_id),
      class_id: String(item.class_id),
      attendance_date: item.attendance_date
        ? item.attendance_date.split("T")[0]
        : "",
      status: item.status,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Cancel Edit
  // =========================
  const handleCancelEdit = () => {
    setEditId(null);
    setForm(initialForm);
  };

  // =========================
  // Delete
  // =========================
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this attendance record?"
    );

    if (!confirmed) return;

    try {
      const token = Cookies.get("token");

      const res = await fetch(
        `${API_URL}/attendance/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();

      if (res.ok) {
        alert("Attendance deleted successfully");
        fetchAttendance();
      } else {
        alert(
          result.error ||
            result.message ||
            "Delete failed"
        );
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const getStatusStyle = (status: string) => {
    if (status === "Present") {
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
    }

    if (status === "Absent") {
      return "bg-red-50 text-red-700 ring-1 ring-red-200";
    }

    return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">

        {/* ======================================
            PAGE HEADER
        ====================================== */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-600" />
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Administration
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Attendance Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track, manage and monitor student attendance records.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Records
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.total}
            </p>
          </div>
        </div>

        {/* ======================================
            STAT CARDS
        ====================================== */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Attendance
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl">✓</span>
              </div>
            </div>
          </div>

          {/* Present */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Present
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.present}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <span className="text-xl">✓</span>
              </div>
            </div>
          </div>

          {/* Absent */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Absent
                </p>

                <p className="mt-2 text-3xl font-bold text-red-600">
                  {stats.absent}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <span className="text-xl">×</span>
              </div>
            </div>
          </div>

          {/* Leave */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  On Leave
                </p>

                <p className="mt-2 text-3xl font-bold text-amber-600">
                  {stats.leave}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <span className="text-xl">•</span>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================
            FORM CARD
        ====================================== */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editId !== null
                    ? "Update Attendance"
                    : "Mark Attendance"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editId !== null
                    ? "Modify the selected attendance record."
                    : "Create a new attendance record for a student."}
                </p>
              </div>

              {editId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Record #{editId}
                </span>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

              {/* Student */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Student
                </label>

                <select
                  value={form.student_id}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      student_id: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                >
                  <option value="">
                    Select student
                  </option>

                  {students.map((student: any) => (
                    <option
                      key={student.id}
                      value={student.id}
                    >
                      {student.first_name}{" "}
                      {student.last_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Class */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Class
                </label>

                <select
                  value={form.class_id}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      class_id: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                >
                  <option value="">
                    Select class
                  </option>

                  {classes.map((cls: any) => (
                    <option
                      key={cls.id}
                      value={cls.id}
                    >
                      {cls.class_name} - {cls.section}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Attendance Date
                </label>

                <input
                  type="date"
                  value={form.attendance_date}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      attendance_date: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status:
                        e.target.value as AttendanceStatus,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="Present">
                    Present
                  </option>

                  <option value="Absent">
                    Absent
                  </option>

                  <option value="Leave">
                    Leave
                  </option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {editId !== null && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`h-11 rounded-xl px-6 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editId !== null
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {submitting
                  ? "Saving..."
                  : editId !== null
                  ? "Update Attendance"
                  : "Mark Attendance"}
              </button>
            </div>
          </form>
        </div>

        {/* ======================================
            ATTENDANCE TABLE
        ====================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Attendance Records
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all student attendance records.
                </p>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                {/* Search */}
                <input
                  type="text"
                  placeholder="Search student or class..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />

                {/* Status */}
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:bg-white"
                >
                  <option value="All">
                    All Status
                  </option>

                  <option value="Present">
                    Present
                  </option>

                  <option value="Absent">
                    Absent
                  </option>

                  <option value="Leave">
                    Leave
                  </option>
                </select>

                {/* Date */}
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) =>
                    setDateFilter(e.target.value)
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Student
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Class
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Date
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                        <p className="mt-3 text-sm text-slate-500">
                          Loading attendance records...
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : filteredAttendance.length > 0 ? (
                  filteredAttendance.map(
                    (item: any) => (
                      <tr
                        key={item.id}
                        className="group transition hover:bg-slate-50/70"
                      >
                        {/* Student */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                              {item.Student?.first_name
                                ?.charAt(0)
                                ?.toUpperCase() || "S"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {item.Student
                                  ? `${item.Student.first_name} ${item.Student.last_name}`
                                  : "Unknown Student"}
                              </p>

                              <p className="text-xs text-slate-400">
                                Student ID:{" "}
                                {item.student_id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Class */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-slate-700">
                              {item.Class
                                ? item.Class.class_name
                                : "Unknown"}
                            </p>

                            {item.Class?.section && (
                              <p className="text-xs text-slate-400">
                                Section{" "}
                                {item.Class.section}
                              </p>
                            )}
                          </div>
                        </td>

                        {/* Date */}
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-slate-700">
                            {item.attendance_date
                              ? new Date(
                                  item.attendance_date
                                ).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )
                              : "-"}
                          </p>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                              item.status
                            )}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                item.status === "Present"
                                  ? "bg-emerald-500"
                                  : item.status ===
                                    "Absent"
                                  ? "bg-red-500"
                                  : "bg-amber-500"
                              }`}
                            />

                            {item.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">

                            <button
                              onClick={() =>
                                handleEdit(item)
                              }
                              className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(item.id)
                              }
                              className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                            >
                              Delete
                            </button>

                          </div>
                        </td>
                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                          <span className="text-2xl">
                            —
                          </span>
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No attendance records found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or
                          filter settings.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {!loading && filteredAttendance.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-700">
                  {filteredAttendance.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-700">
                  {attendanceList.length}
                </span>{" "}
                attendance records
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}