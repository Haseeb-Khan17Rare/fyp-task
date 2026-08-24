"use client";

import Cookies from "js-cookie";
import API_URL from "@/config/api";
import { useEffect, useState, FormEvent } from "react";

// =========================
// Types
// =========================

interface ClassItem {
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
  phone?: string;
  email?: string;
  address?: string;
  class_id: number;
  Class?: ClassItem;
}

interface Credentials {
  username: string;
  email: string;
  password: string;
}

interface StudentForm {
  first_name: string;
  last_name: string;
  father_name: string;
  gender: string;
  phone: string;
  email: string;
  password?: string;
  address: string;
  class_id: string;
}

// =========================
// Initial Form
// =========================

const initialForm: StudentForm = {
  first_name: "",
  last_name: "",
  father_name: "",
  gender: "Male",
  phone: "",
  email: "",
  password: "",
  address: "",
  class_id: "",
};

// =========================
// Component
// =========================

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [createdCredentials, setCreatedCredentials] =
    useState<Credentials | null>(null);

  const [form, setForm] = useState<StudentForm>(initialForm);

  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [error, setError] = useState("");

  // =========================
  // Fetch Students
  // =========================

  const fetchStudents = async () => {
    try {
      setError("");

      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/student/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch students");
      }

      const studentsData = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      setStudents(studentsData);
    } catch (error: any) {
      console.error("FETCH STUDENTS ERROR:", error);
      setError(error.message || "Failed to fetch students");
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

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch classes");
      }

      const classesData = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      setClasses(classesData);
    } catch (error: any) {
      console.error("FETCH CLASSES ERROR:", error);
      setError(error.message || "Failed to fetch classes");
    }
  };

  // =========================
  // Initial Load
  // =========================

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  // =========================
  // Reset Form
  // =========================

  const resetForm = () => {
    setForm(initialForm);
    setEditId(null);
  };

  // =========================
  // Open Add Form
  // =========================

  const handleAddStudent = () => {
    resetForm();
    setCreatedCredentials(null);
    setError("");
    setShowForm(true);
  };

  // =========================
  // Close Form
  // =========================

  const handleCloseForm = () => {
    resetForm();
    setCreatedCredentials(null);
    setError("");
    setShowForm(false);
  };

  // =========================
  // Submit
  // =========================

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editId === null && !form.password?.trim()) {
      setError("Please provide a password for the student account");
      return;
    }

    setLoading(true);
    setError("");
    setCreatedCredentials(null);

    try {
      const token = Cookies.get("token");

      const url =
        editId !== null
          ? `${API_URL}/student/update/${editId}`
          : `${API_URL}/student/create`;

      const method = editId !== null ? "PUT" : "POST";

      const studentData = {
        ...form,
        class_id: Number(form.class_id),
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(studentData),
      });

      const responseText = await res.text();

      let data: any = {};

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("Backend response is not valid JSON");
      }

      if (!res.ok) {
        throw new Error(data.message || "Operation failed");
      }

      // =========================
      // Create
      // =========================

      if (editId === null) {
        if (data.credentials) {
          setCreatedCredentials({
            username: data.credentials.username,
            email: data.credentials.email,
            password: data.credentials.password,
          });
        }

        setForm(initialForm);
        setEditId(null);

        await fetchStudents();
      }

      // =========================
      // Update
      // =========================

      else {
        setForm(initialForm);
        setEditId(null);
        setShowForm(false);

        await fetchStudents();
      }
    } catch (error: any) {
      console.error("HANDLE SUBMIT ERROR:", error);
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Edit Student
  // =========================

  const handleEdit = (student: Student) => {
    setEditId(student.id);

    setCreatedCredentials(null);
    setError("");

    setForm({
      first_name: student.first_name || "",
      last_name: student.last_name || "",
      father_name: student.father_name || "",
      gender: student.gender || "Male",
      phone: student.phone || "",
      email: student.email || "",
      password: "",
      address: student.address || "",
      class_id: String(student.class_id || ""),
    });

    setShowForm(true);

    // Scroll to form
    setTimeout(() => {
      document
        .getElementById("student-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  // =========================
  // Delete Student
  // =========================

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setDeleteLoading(id);
      setError("");

      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/student/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseText = await res.text();

      let data: any = {};

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("Backend response is not valid JSON");
      }

      if (!res.ok) {
        throw new Error(data.message || "Delete failed");
      }

      await fetchStudents();

      if (editId === id) {
        handleCloseForm();
      }
    } catch (error: any) {
      console.error("DELETE ERROR:", error);
      setError(error.message || "Something went wrong while deleting");
    } finally {
      setDeleteLoading(null);
    }
  };

  // =========================
  // Render
  // =========================

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-9a4 4 0 110 8 4 4 0 010-8zm6 4a3 3 0 100-6 3 3 0 000 6z"
                    />
                  </svg>
                </div>

                <div>
                  <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    Student Management
                  </h1>

                  <p className="mt-0.5 text-sm text-slate-500">
                    Manage students, credentials, classes and records
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={showForm ? handleCloseForm : handleAddStudent}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition sm:w-auto ${
                showForm
                  ? "bg-slate-700 hover:bg-slate-800"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {showForm ? (
                <>
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  Close Form
                </>
              ) : (
                <>
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add Student
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Error */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.5m0 3h.01M10.3 3.8L2.9 17a2 2 0 001.7 3h14.8a2 2 0 001.7-3L13.7 3.8a2 2 0 00-3.4 0z"
              />
            </svg>

            <div className="flex-1 text-sm font-medium">{error}</div>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        )}

        {/* Credentials Box */}
        {createdCredentials && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50 px-5 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                ✓
              </div>

              <div>
                <h2 className="font-bold text-emerald-800">
                  Student Created Successfully
                </h2>

                <p className="text-sm text-emerald-700">
                  Save these login credentials securely.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCreatedCredentials(null)}
                className="ml-auto text-emerald-600 hover:text-emerald-800"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Username
                </p>
                <p className="mt-1 break-all font-semibold text-slate-900">
                  {createdCredentials.username}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </p>
                <p className="mt-1 break-all font-semibold text-slate-900">
                  {createdCredentials.email}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Password
                </p>
                <p className="mt-1 break-all font-mono font-semibold text-slate-900">
                  {createdCredentials.password}
                </p>
              </div>
            </div>

            <div className="border-t border-emerald-100 bg-emerald-50/50 px-5 py-3">
              <p className="text-xs text-slate-600">
                Please save this password. It may not be shown again.
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div
            id="student-form"
            className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            {/* Form Header */}
            <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-white px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  {editId !== null ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.5-9.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 7.5-7.5z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {editId !== null
                      ? "Edit Student"
                      : "Add New Student"}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {editId !== null
                      ? "Update student information below."
                      : "Enter student details and assign a secure login password."}
                  </p>
                </div>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {/* First Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    First Name
                    <span className="text-red-500"> *</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter first name"
                    value={form.first_name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        first_name: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Last Name
                    <span className="text-red-500"> *</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter last name"
                    value={form.last_name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        last_name: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                {/* Father Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Father Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter father name"
                    value={form.father_name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        father_name: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Gender
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        gender: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Email
                    <span className="text-red-500"> *</span>
                  </label>
                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    required
                  />
                </div>

                {/* Password (Only on Add) */}
                {editId === null && (
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Login Password
                      <span className="text-red-500"> *</span>
                    </label>
                    <input
                      type="password"
                      placeholder="e.g. Student@123"
                      value={form.password || ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          password: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                      required
                    />
                  </div>
                )}

                {/* Class */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Class
                    <span className="text-red-500"> *</span>
                  </label>
                  <select
                    value={form.class_id}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        class_id: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    required
                  >
                    <option value="">Select Class</option>
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.class_name} - {cls.section}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Address */}
                <div className={editId === null ? "lg:col-span-3 md:col-span-2" : "md:col-span-2"}>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="Enter complete address"
                    value={form.address}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        address: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  disabled={loading}
                  className="w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Saving...
                    </>
                  ) : editId !== null ? (
                    <>
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12l4 4L19 6"
                        />
                      </svg>
                      Update Student
                    </>
                  ) : (
                    <>
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      Save Student
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Students
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {students.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-9a4 4 0 110 8 4 4 0 010-8zm6 4a3 3 0 100-6 3 3 0 000 6z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Classes
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {classes.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 7H20v14H6.5A2.5 2.5 0 014 18.5v-14z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Male / Female
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {students.filter(
                    (student) =>
                      student.gender?.toLowerCase() === "male"
                  ).length}{" "}
                  /{" "}
                  {
                    students.filter(
                      (student) =>
                        student.gender?.toLowerCase() === "female"
                    ).length
                  }
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm7-1a4 4 0 100-8 4 4 0 000 8z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Table Header */}
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Students List
              </h2>
              <p className="text-sm text-slate-500">
                View and manage all registered students
              </p>
            </div>

            <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-600">
              {students.length} Students
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[950px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    ID
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Student
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Father Name
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Class
                  </th>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                    Contact
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr
                      key={student.id}
                      className="transition hover:bg-slate-50"
                    >
                      {/* ID */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                          #{student.id}
                        </span>
                      </td>

                      {/* Student */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                            {student.first_name?.charAt(0)?.toUpperCase()}
                            {student.last_name?.charAt(0)?.toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">
                              {student.first_name} {student.last_name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {student.gender || "N/A"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Father */}
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {student.father_name || "-"}
                      </td>

                      {/* Class */}
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {student.Class
                            ? `${student.Class.class_name} - ${student.Class.section}`
                            : `Class ${student.class_id}`}
                        </span>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="max-w-[220px]">
                          <p className="truncate text-sm font-medium text-slate-700">
                            {student.phone || "-"}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {student.email || "-"}
                          </p>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:border-amber-300 hover:bg-amber-100"
                          >
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.5-9.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 7.5-7.5z"
                              />
                            </svg>
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(student.id)}
                            disabled={deleteLoading === student.id}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deleteLoading === student.id ? (
                              <>
                                <svg
                                  className="h-4 w-4 animate-spin"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  />
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                  />
                                </svg>
                                Deleting
                              </>
                            ) : (
                              <>
                                <svg
                                  className="h-4 w-4"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 7h12m-9 0v10m6-10v10M9 7V4h6v3m-9 0l1 13h10l1-13"
                                  />
                                </svg>
                                Delete
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <svg
                            className="h-7 w-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-9a4 4 0 110 8 4 4 0 010-8z"
                            />
                          </svg>
                        </div>

                        <p className="font-semibold text-slate-700">
                          No students found
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Add a student to get started.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {students.length > 0 ? (
              students.map((student) => (
                <div
                  key={student.id}
                  className="p-4 transition hover:bg-slate-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                      {student.first_name?.charAt(0)?.toUpperCase()}
                      {student.last_name?.charAt(0)?.toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-bold text-slate-900">
                            {student.first_name} {student.last_name}
                          </h3>

                          <p className="mt-0.5 text-xs text-slate-500">
                            Student ID #{student.id}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          {student.Class
                            ? `${student.Class.class_name}-${student.Class.section}`
                            : `Class ${student.class_id}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        Father Name
                      </p>
                      <p className="mt-0.5 break-words text-sm font-medium text-slate-700">
                        {student.father_name || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        Phone
                      </p>
                      <p className="mt-0.5 break-words text-sm font-medium text-slate-700">
                        {student.phone || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        Email
                      </p>
                      <p className="mt-0.5 break-all text-sm font-medium text-slate-700">
                        {student.email || "-"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        Gender
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-700">
                        {student.gender || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(student)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.5-9.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 7.5-7.5z"
                        />
                      </svg>
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(student.id)}
                      disabled={deleteLoading === student.id}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deleteLoading === student.id ? (
                        <>
                          <svg
                            className="h-4 w-4 animate-spin"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                          </svg>
                          Deleting
                        </>
                      ) : (
                        <>
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 7h12m-9 0v10m6-10v10M9 7V4h6v3m-9 0l1 13h10l1-13"
                            />
                          </svg>
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-5 py-14 text-center">
                <div className="flex flex-col items-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-9a4 4 0 110 8 4 4 0 010-8z"
                      />
                    </svg>
                  </div>

                  <p className="font-semibold text-slate-700">
                    No students found
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Add a student to get started.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}