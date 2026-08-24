"use client";

import React, { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Department {
  id: number;
  department_name: string;
  department_code: string;
  hod_name?: string;
}

interface DepartmentFormData {
  department_name: string;
  department_code: string;
  hod_name: string;
}

const DepartmentManagement: React.FC = () => {
  const initialForm: DepartmentFormData = {
    department_name: "",
    department_code: "",
    hod_name: "",
  };

  const [departments, setDepartments] = useState<Department[]>([]);
  const [formData, setFormData] =
    useState<DepartmentFormData>(initialForm);

  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  // =========================
  // Fetch Departments
  // =========================
  const fetchDepartments = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const token = Cookies.get("token");

      const response = await fetch(`${API_URL}/department/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch departments");
      }

      const result = await response.json();

      const data = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
        ? result.data
        : [];

      setDepartments(data);
    } catch (err: any) {
      console.error("Department fetch error:", err);
      setError(err.message || "Failed to fetch departments");
      setDepartments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  // =========================
  // Handle Input
  // =========================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Statistics
  // =========================
  const stats = useMemo(() => {
    return {
      total: departments.length,
      withHod: departments.filter(
        (department) =>
          department.hod_name &&
          department.hod_name.trim() !== ""
      ).length,
      withoutHod: departments.filter(
        (department) =>
          !department.hod_name ||
          department.hod_name.trim() === ""
      ).length,
    };
  }, [departments]);

  // =========================
  // Search
  // =========================
  const filteredDepartments = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    if (!searchValue) {
      return departments;
    }

    return departments.filter((department) => {
      const name =
        department.department_name?.toLowerCase() || "";

      const code =
        department.department_code?.toLowerCase() || "";

      const hod =
        department.hod_name?.toLowerCase() || "";

      return (
        name.includes(searchValue) ||
        code.includes(searchValue) ||
        hod.includes(searchValue)
      );
    });
  }, [departments, search]);

  // =========================
  // Create / Update
  // =========================
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const token = Cookies.get("token");

      const url =
        editingId !== null
          ? `${API_URL}/department/update/${editingId}`
          : `${API_URL}/department/create`;

      const method =
        editingId !== null ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            (editingId !== null
              ? "Failed to update department"
              : "Failed to create department")
        );
      }

      alert(
        editingId !== null
          ? "Department updated successfully"
          : "Department added successfully"
      );

      setFormData(initialForm);
      setEditingId(null);

      await fetchDepartments();
    } catch (err: any) {
      console.error("Department submit error:", err);

      setError(
        err.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // Edit
  // =========================
  const handleEdit = (department: Department) => {
    setEditingId(department.id);

    setFormData({
      department_name:
        department.department_name || "",
      department_code:
        department.department_code || "",
      hod_name: department.hod_name || "",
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
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  // =========================
  // Delete
  // =========================
  const handleDelete = async (
    id: number
  ): Promise<void> => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const token = Cookies.get("token");

      const response = await fetch(
        `${API_URL}/department/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            "Failed to delete department"
        );
      }

      alert("Department deleted successfully");

      await fetchDepartments();
    } catch (err: any) {
      console.error("Department delete error:", err);

      setError(
        err.message || "Failed to delete department"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">

        {/* ======================================
            HEADER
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
              Department Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, update and manage university departments.
            </p>
          </div>

          {/* Total */}
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Departments
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.total}
            </p>
          </div>
        </div>

        {/* ======================================
            ERROR
        ====================================== */}
        {error && (
          <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <div>
              <p className="font-semibold">
                Something went wrong
              </p>

              <p className="mt-1">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-lg font-bold text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </div>
        )}

        {/* ======================================
            STAT CARDS
        ====================================== */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Departments
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  D
                </span>
              </div>
            </div>
          </div>

          {/* With HOD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Departments With HOD
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.withHod}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <span className="text-xl">
                  ✓
                </span>
              </div>
            </div>
          </div>

          {/* Without HOD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  HOD Not Assigned
                </p>

                <p className="mt-2 text-3xl font-bold text-amber-600">
                  {stats.withoutHod}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <span className="text-xl">
                  !
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ======================================
            DEPARTMENT FORM
        ====================================== */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editingId !== null
                    ? "Update Department"
                    : "Add New Department"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editingId !== null
                    ? "Modify the selected department information."
                    : "Create a department and assign its HOD."}
                </p>
              </div>

              {editingId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Department #{editingId}
                </span>
              )}

            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {/* Department Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Department Name
                </label>

                <input
                  type="text"
                  name="department_name"
                  value={formData.department_name}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                />
              </div>

              {/* Department Code */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Department Code
                </label>

                <input
                  type="text"
                  name="department_code"
                  value={formData.department_code}
                  onChange={handleChange}
                  placeholder="e.g. CS"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm uppercase text-slate-700 outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                />
              </div>

              {/* HOD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Head of Department
                </label>

                <input
                  type="text"
                  name="hod_name"
                  value={formData.hod_name}
                  onChange={handleChange}
                  placeholder="e.g. Dr. Ahmed Khan"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {editingId !== null && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={submitting}
                  className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`h-11 rounded-xl px-6 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingId !== null
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {submitting
                  ? "Saving..."
                  : editingId !== null
                  ? "Update Department"
                  : "Add Department"}
              </button>

            </div>
          </form>
        </div>

        {/* ======================================
            DEPARTMENTS TABLE
        ====================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Departments
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all registered departments.
                </p>
              </div>

              {/* Search */}
              <div className="w-full sm:max-w-md">
                <input
                  type="text"
                  placeholder="Search department, code, HOD..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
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
                    Department
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Code
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    HOD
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
                      colSpan={4}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center">

                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                        <p className="mt-3 text-sm text-slate-500">
                          Loading departments...
                        </p>

                      </div>
                    </td>
                  </tr>
                ) : filteredDepartments.length > 0 ? (
                  filteredDepartments.map(
                    (department) => (
                      <tr
                        key={department.id}
                        className="group transition hover:bg-slate-50/70"
                      >

                        {/* Department */}
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                              {department.department_name
                                ?.charAt(0)
                                ?.toUpperCase() || "D"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {department.department_name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Department ID:{" "}
                                {department.id}
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* Code */}
                        <td className="px-6 py-4">

                          <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
                            {department.department_code}
                          </span>

                        </td>

                        {/* HOD */}
                        <td className="px-6 py-4">

                          {department.hod_name ? (
                            <div>
                              <p className="font-medium text-slate-700">
                                {department.hod_name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Head of Department
                              </p>
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              Not Assigned
                            </span>
                          )}

                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">

                          <div className="flex flex-wrap justify-end gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(department)
                              }
                              className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  department.id
                                )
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
                      colSpan={4}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl font-bold text-slate-400">
                          D
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No departments found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or add a new department.
                        </p>

                      </div>

                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* Footer */}
          {!loading &&
            filteredDepartments.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-700">
                    {filteredDepartments.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-700">
                    {departments.length}
                  </span>{" "}
                  departments
                </p>

              </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default DepartmentManagement;