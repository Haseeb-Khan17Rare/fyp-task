"use client";

import Cookies from "js-cookie";
import API_URL from "@/config/api";
import { useEffect, useState } from "react";

type Teacher = {
  id: number;
  name: string;
  email: string;
  phone: string;
  qualification: string;
  salary: number;
  joining_date: string;
};

const emptyForm = {
  name: "",
  email: "",
  password: "",
  phone: "",
  qualification: "",
  salary: "",
  joining_date: "",
};

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);

  const [formData, setFormData] = useState(emptyForm);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    fetchTeachers();
  }, []);

  // =========================
  // FETCH TEACHERS
  // =========================
  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const token = Cookies.get("token");

      const response = await fetch(`${API_URL}/teacher/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (Array.isArray(data)) {
        setTeachers(data);
      } else if (Array.isArray(data.data)) {
        setTeachers(data.data);
      } else if (Array.isArray(data.teachers)) {
        setTeachers(data.teachers);
      } else {
        setTeachers([]);
      }
    } catch (error) {
      console.error("FETCH TEACHERS ERROR:", error);
      alert("Failed to load teachers");
      setTeachers([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OPEN ADD MODAL
  // =========================
  const handleOpenAddModal = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  // =========================
  // OPEN EDIT MODAL
  // =========================
  const handleOpenEditModal = (teacher: Teacher) => {
    setIsEditing(true);
    setCurrentId(teacher.id);

    setFormData({
      name: teacher.name || "",
      email: teacher.email || "",
      password: "",
      phone: teacher.phone || "",
      qualification: teacher.qualification || "",
      salary:
        teacher.salary !== null && teacher.salary !== undefined
          ? teacher.salary.toString()
          : "",
      joining_date: teacher.joining_date
        ? teacher.joining_date.split("T")[0]
        : "",
    });

    setIsModalOpen(true);
  };

  // =========================
  // CLOSE MODAL
  // =========================
  const handleCloseModal = () => {
    if (saving) return;

    setIsModalOpen(false);
    setIsEditing(false);
    setCurrentId(null);
    setFormData(emptyForm);
  };

  // =========================
  // CREATE / UPDATE
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Teacher name is required");
      return;
    }

    if (!isEditing && !formData.password.trim()) {
      alert("Please set a password for the teacher account");
      return;
    }

    try {
      setSaving(true);

      const url = isEditing
        ? `${API_URL}/teacher/update/${currentId}`
        : `${API_URL}/teacher/create`;

      const method = isEditing ? "PUT" : "POST";
      const token = Cookies.get("token");

      const payload = {
        ...formData,
        name: formData.name.trim(),
        salary: formData.salary ? Number(formData.salary) : 0,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        alert(
          result.message ||
            (isEditing
              ? "Teacher Updated Successfully"
              : "Teacher Created Successfully")
        );

        setIsModalOpen(false);
        setIsEditing(false);
        setCurrentId(null);
        setFormData(emptyForm);

        await fetchTeachers();
      } else {
        alert(result.message || "Something went wrong");
      }
    } catch (error) {
      console.error("SAVE TEACHER ERROR:", error);
      alert("Failed to save teacher");
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this teacher?")) return;

    try {
      setDeletingId(id);
      const token = Cookies.get("token");

      const response = await fetch(`${API_URL}/teacher/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message || "Teacher Deleted Successfully");
        await fetchTeachers();
      } else {
        alert(result.message || "Failed to delete teacher");
      }
    } catch (error) {
      console.error("DELETE TEACHER ERROR:", error);
      alert("Failed to delete teacher");
    } finally {
      setDeletingId(null);
    }
  };

  const formatSalary = (salary: number) => {
    if (!salary) return "-";
    return `$${Number(salary).toLocaleString()}`;
  };

  const formatDate = (date: string) => {
    if (!date) return "-";
    return date.split("T")[0];
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-[1600px]">

        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Manage Teachers
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage teacher accounts, salaries, credentials and profiles
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
          >
            <span className="text-lg leading-none">+</span>
            Add Teacher
          </button>
        </div>

        {/* STATS */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total Teachers</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{teachers.length}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Active Records</p>
            <p className="mt-1 text-2xl font-bold text-green-600">{teachers.length}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-medium text-slate-500">Average Salary</p>
            <p className="mt-1 text-2xl font-bold text-blue-600">
              $
              {teachers.length
                ? Math.round(
                    teachers.reduce(
                      (total, teacher) => total + Number(teacher.salary || 0),
                      0
                    ) / teachers.length
                  ).toLocaleString()
                : "0"}
            </p>
          </div>
        </div>

        {/* TEACHERS CONTAINER */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* DESKTOP TABLE */}
          <div className="hidden md:block">
            {loading ? (
              <div className="flex min-h-[300px] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
                  <p className="text-sm text-slate-500">Loading teachers...</p>
                </div>
              </div>
            ) : teachers.length === 0 ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center p-6">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                  <span className="text-2xl">👨‍🏫</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800">No teachers found</h3>
                <p className="mt-1 text-sm text-slate-500">Add your first teacher to get started.</p>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[1050px] table-auto border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">ID</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Teacher</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Email</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Qualification</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Salary</th>
                      <th className="whitespace-nowrap px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Joining Date</th>
                      <th className="whitespace-nowrap px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teachers.map((teacher) => (
                      <tr key={teacher.id} className="transition hover:bg-slate-50">
                        <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-600">#{teacher.id}</td>
                        <td className="px-5 py-4">
                          <div className="flex min-w-[190px] items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                              {teacher.name ? teacher.name.charAt(0).toUpperCase() : "T"}
                            </div>
                            <div className="min-w-0">
                              <p className="whitespace-nowrap text-sm font-semibold text-slate-900">{teacher.name}</p>
                              <p className="mt-0.5 text-xs text-slate-500">Teacher</p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{teacher.email || "-"}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{teacher.phone || "-"}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{teacher.qualification || "-"}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-900">{formatSalary(teacher.salary)}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{formatDate(teacher.joining_date)}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleOpenEditModal(teacher)}
                              className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(teacher.id)}
                              disabled={deletingId === teacher.id}
                              className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                            >
                              {deletingId === teacher.id ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* MOBILE CARDS */}
          <div className="block md:hidden">
            {loading ? (
              <div className="flex min-h-[300px] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
                  <p className="text-sm text-slate-500">Loading teachers...</p>
                </div>
              </div>
            ) : teachers.length === 0 ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center p-6">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                  <span className="text-2xl">👨‍🏫</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800">No teachers found</h3>
                <p className="mt-1 text-center text-sm text-slate-500">Add your first teacher to get started.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                          {teacher.name ? teacher.name.charAt(0).toUpperCase() : "T"}
                        </div>
                        <div className="min-w-0">
                          <h3 className="break-words text-base font-bold text-slate-900">{teacher.name}</h3>
                          <p className="mt-0.5 text-xs text-slate-500">Teacher #{teacher.id}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">Active</span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Email</p>
                        <p className="mt-1 break-all text-sm text-slate-700">{teacher.email || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Phone</p>
                        <p className="mt-1 break-words text-sm text-slate-700">{teacher.phone || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Qualification</p>
                        <p className="mt-1 break-words text-sm font-medium text-slate-800">{teacher.qualification || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Salary</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">{formatSalary(teacher.salary)}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Joining Date</p>
                        <p className="mt-1 text-sm text-slate-700">{formatDate(teacher.joining_date)}</p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                      <button
                        onClick={() => handleOpenEditModal(teacher)}
                        className="rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(teacher.id)}
                        disabled={deletingId === teacher.id}
                        className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                      >
                        {deletingId === teacher.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {isEditing ? "Edit Teacher" : "Add New Teacher"}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {isEditing ? "Update teacher information" : "Enter teacher details and set credentials"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                disabled={saving}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200 hover:text-slate-700 disabled:opacity-50"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-6">
              <form
                id="teacher-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Teacher Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter teacher name"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="teacher@email.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Password (Only on Add) */}
                {!isEditing && (
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Login Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="e.g. Teacher@123"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                )}

                {/* Phone */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="03001234567"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Qualification */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Qualification
                  </label>
                  <input
                    type="text"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    placeholder="e.g. MSCS, BSCS, PhD"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Salary */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Salary
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    placeholder="90000"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Joining Date */}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    value={formData.joining_date}
                    onChange={(e) => setFormData({ ...formData, joining_date: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </form>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 sm:w-auto"
              >
                Cancel
              </button>

              <button
                type="submit"
                form="teacher-form"
                disabled={saving}
                className="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60 sm:w-auto"
              >
                {saving
                  ? "Saving..."
                  : isEditing
                  ? "Update Teacher"
                  : "Save Teacher"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}