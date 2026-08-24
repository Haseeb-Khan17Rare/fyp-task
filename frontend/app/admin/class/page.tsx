"use client";

import Cookies from "js-cookie";
import { useEffect, useMemo, useState } from "react";
import API_URL from "@/config/api";

type ClassForm = {
  class_name: string;
  section: string;
};

export default function ClassesPage() {
  const initialForm: ClassForm = {
    class_name: "",
    section: "",
  };

  const [classes, setClasses] = useState<any[]>([]);
  const [form, setForm] = useState<ClassForm>(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [sectionFilter, setSectionFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // =========================
  // Fetch Classes
  // =========================
  const fetchClasses = async () => {
    try {
      setLoading(true);

      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/class/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      setClasses(result.data || result || []);
    } catch (error) {
      console.log("Class Fetch Error:", error);
      setClasses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // =========================
  // Unique Sections
  // =========================
  const sections = useMemo(() => {
    const unique = classes
      .map((item) => item.section)
      .filter(Boolean);

    return [...new Set(unique)].sort();
  }, [classes]);

  // =========================
  // Filter Classes
  // =========================
  const filteredClasses = useMemo(() => {
    return classes.filter((item) => {
      const className =
        item.class_name?.toLowerCase() || "";

      const section =
        item.section?.toLowerCase() || "";

      const searchValue = search.toLowerCase();

      const matchesSearch =
        className.includes(searchValue) ||
        section.includes(searchValue);

      const matchesSection =
        sectionFilter === "All" ||
        item.section === sectionFilter;

      return matchesSearch && matchesSection;
    });
  }, [classes, search, sectionFilter]);

  // =========================
  // Create / Update
  // =========================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const url =
        editId !== null
          ? `${API_URL}/class/update/${editId}`
          : `${API_URL}/class/create`;

      const method =
        editId !== null ? "PUT" : "POST";

      const token = Cookies.get("token");

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (res.ok) {
        alert(
          editId !== null
            ? "Class updated successfully"
            : "Class added successfully"
        );

        setForm(initialForm);
        setEditId(null);

        await fetchClasses();
      } else {
        alert(
          result.message ||
            result.error ||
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
      class_name: item.class_name || "",
      section: item.section || "",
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
      "Are you sure you want to delete this class?"
    );

    if (!confirmed) return;

    try {
      const token = Cookies.get("token");

      const res = await fetch(
        `${API_URL}/class/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();

      if (res.ok) {
        alert("Class deleted successfully");
        fetchClasses();
      } else {
        alert(
          result.message ||
            result.error ||
            "Delete failed"
        );
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong while deleting");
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
              Class Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, organize and manage classes and sections.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Classes
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {classes.length}
            </p>
          </div>
        </div>

        {/* ======================================
            STAT CARDS
        ====================================== */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Classes
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {classes.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  #
                </span>
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Sections
                </p>

                <p className="mt-2 text-3xl font-bold text-indigo-600">
                  {sections.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <span className="text-xl font-bold">
                  A
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* ======================================
            FORM
        ====================================== */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editId !== null
                    ? "Update Class"
                    : "Add New Class"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editId !== null
                    ? "Modify the selected class information."
                    : "Create a new class and assign its section."}
                </p>
              </div>

              {editId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Class #{editId}
                </span>
              )}

            </div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Class Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Class Name
                </label>

                <input
                  type="text"
                  value={form.class_name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      class_name: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  placeholder="e.g. 10th"
                  required
                />
              </div>

              {/* Section */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Section
                </label>

                <input
                  type="text"
                  value={form.section}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      section: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  placeholder="e.g. A"
                  required
                />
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
                  ? "Update Class"
                  : "Add Class"}
              </button>

            </div>
          </form>
        </div>

        {/* ======================================
            TABLE
        ====================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Classes
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all registered classes.
                </p>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <input
                  type="text"
                  placeholder="Search class or section..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />

                <select
                  value={sectionFilter}
                  onChange={(e) =>
                    setSectionFilter(e.target.value)
                  }
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:bg-white"
                >
                  <option value="All">
                    All Sections
                  </option>

                  {sections.map((section) => (
                    <option
                      key={section}
                      value={section}
                    >
                      Section {section}
                    </option>
                  ))}
                </select>

              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px]">

              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    ID
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Class
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Section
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
                          Loading classes...
                        </p>

                      </div>
                    </td>
                  </tr>
                ) : filteredClasses.length > 0 ? (
                  filteredClasses.map((item) => (
                    <tr
                      key={item.id}
                      className="group transition hover:bg-slate-50/70"
                    >

                      {/* ID */}
                      <td className="px-6 py-4">
                        <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-slate-100 px-2 text-xs font-bold text-slate-600">
                          #{item.id}
                        </span>
                      </td>

                      {/* Class */}
                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                            {item.class_name
                              ?.charAt(0)
                              ?.toUpperCase() || "C"}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800">
                              {item.class_name}
                            </p>

                            <p className="text-xs text-slate-400">
                              Class ID: {item.id}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* Section */}
                      <td className="px-6 py-4">

                        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100">

                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold">
                            {item.section
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </span>

                          Section {item.section}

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
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                          #
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No classes found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or
                          section filter.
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
            filteredClasses.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-700">
                    {filteredClasses.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-700">
                    {classes.length}
                  </span>{" "}
                  classes
                </p>

              </div>
            )}

        </div>
      </div>
    </div>
  );
}