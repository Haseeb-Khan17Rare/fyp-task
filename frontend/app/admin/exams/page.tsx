"use client";

import React, { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Exam {
  id: number;
  exam_name: string;
  exam_date?: string;
  course_id?: number | string;
  class_id?: number | string;
  total_marks?: number | string;
  Course?: {
    course_name?: string;
  };
  Class?: {
    class_name?: string;
    name?: string;
    section?: string;
  };
}

interface Course {
  id: number;
  course_name: string;
}

interface ClassItem {
  id: number;
  class_name?: string;
  name?: string;
  section?: string;
}

interface ExamFormData {
  exam_name: string;
  exam_date: string;
  course_id: string;
  class_id: string;
  total_marks: string;
}

export default function ExamsPage() {
  // ==========================================
  // Initial Form
  // ==========================================

  const initialForm: ExamFormData = {
    exam_name: "",
    exam_date: "",
    course_id: "",
    class_id: "",
    total_marks: "",
  };

  // ==========================================
  // States
  // ==========================================

  const [exams, setExams] = useState<Exam[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  const [formData, setFormData] =
    useState<ExamFormData>(initialForm);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [submitting, setSubmitting] =
    useState<boolean>(false);

  const [search, setSearch] =
    useState<string>("");

  const [error, setError] =
    useState<string>("");

  // ==========================================
  // Fetch Exams
  // ==========================================

  const fetchExams = async () => {
    try {
      setLoading(true);
      setError("");

      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/exam/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to fetch exams"
        );
      }

      setExams(
        Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : []
      );
    } catch (err: any) {
      console.error("Error fetching exams:", err);
      setError(
        err.message || "Failed to fetch exams"
      );
      setExams([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Fetch Classes
  // ==========================================

  const fetchClasses = async () => {
    try {
      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/class/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setClasses(
        Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : []
      );
    } catch (err) {
      console.error(
        "Error fetching classes:",
        err
      );
      setClasses([]);
    }
  };

  // ==========================================
  // Fetch Courses
  // ==========================================

  const fetchCourses = async () => {
    try {
      const token = Cookies.get("token");

      const res = await fetch(`${API_URL}/course/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setCourses(
        Array.isArray(data)
          ? data
          : Array.isArray(data.data)
          ? data.data
          : []
      );
    } catch (err) {
      console.error(
        "Error fetching courses:",
        err
      );
      setCourses([]);
    }
  };

  // ==========================================
  // Initial Load
  // ==========================================

  useEffect(() => {
    fetchExams();
    fetchClasses();
    fetchCourses();
  }, []);

  // ==========================================
  // Statistics
  // ==========================================

  const stats = useMemo(() => {
    const totalMarks = exams.reduce(
      (sum, exam) =>
        sum + Number(exam.total_marks || 0),
      0
    );

    return {
      total: exams.length,
      totalMarks,
      courses: courses.length,
      classes: classes.length,
    };
  }, [exams, courses, classes]);

  // ==========================================
  // Filter / Search
  // ==========================================

  const filteredExams = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    if (!searchValue) {
      return exams;
    }

    return exams.filter((exam) => {
      const examName =
        exam.exam_name?.toLowerCase() || "";

      const courseName =
        exam.Course?.course_name?.toLowerCase() ||
        "";

      const className =
        exam.Class?.class_name?.toLowerCase() ||
        exam.Class?.name?.toLowerCase() ||
        "";

      const section =
        exam.Class?.section?.toLowerCase() ||
        "";

      return (
        examName.includes(searchValue) ||
        courseName.includes(searchValue) ||
        className.includes(searchValue) ||
        section.includes(searchValue)
      );
    });
  }, [exams, search]);

  // ==========================================
  // Input Change
  // ==========================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // Create / Update Exam
  // ==========================================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const token = Cookies.get("token");

      const url =
        editingId !== null
          ? `${API_URL}/exam/update/${editingId}`
          : `${API_URL}/exam/create`;

      const method =
        editingId !== null ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          exam_name: formData.exam_name,
          exam_date: formData.exam_date,
          course_id: Number(formData.course_id),
          class_id: Number(formData.class_id),
          total_marks: Number(formData.total_marks),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message ||
            result.error ||
            "Operation failed"
        );
      }

      alert(
        editingId !== null
          ? "Exam updated successfully"
          : "Exam created successfully"
      );

      setFormData(initialForm);
      setEditingId(null);

      await fetchExams();
    } catch (err: any) {
      console.error(err);

      setError(
        err.message || "Something went wrong"
      );

      alert(
        err.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // Edit Exam
  // ==========================================

  const handleEdit = (exam: Exam) => {
    setEditingId(exam.id);

    setFormData({
      exam_name: exam.exam_name || "",

      exam_date: exam.exam_date
        ? exam.exam_date.split("T")[0]
        : "",

      course_id:
        exam.course_id !== undefined &&
        exam.course_id !== null
          ? String(exam.course_id)
          : "",

      class_id:
        exam.class_id !== undefined &&
        exam.class_id !== null
          ? String(exam.class_id)
          : "",

      total_marks:
        exam.total_marks !== undefined &&
        exam.total_marks !== null
          ? String(exam.total_marks)
          : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // Cancel Edit
  // ==========================================

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  // ==========================================
  // Delete Exam
  // ==========================================

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this exam?"
    );

    if (!confirmed) return;

    try {
      const token = Cookies.get("token");

      const res = await fetch(
        `${API_URL}/exam/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message ||
            result.error ||
            "Delete failed"
        );
      }

      alert("Exam deleted successfully");

      await fetchExams();
    } catch (err: any) {
      console.error(err);

      alert(
        err.message ||
          "Something went wrong while deleting"
      );
    }
  };

  // ==========================================
  // Format Date
  // ==========================================

  const formatDate = (
    date?: string
  ) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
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
              Exam Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, schedule and manage university examinations.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Exams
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
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* ======================================
            STAT CARDS
        ====================================== */}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total Exams */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Exams
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  E
                </span>
              </div>

            </div>
          </div>

          {/* Courses */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Available Courses
                </p>

                <p className="mt-2 text-3xl font-bold text-indigo-600">
                  {stats.courses}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <span className="text-xl font-bold">
                  C
                </span>
              </div>

            </div>
          </div>

          {/* Classes */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Available Classes
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.classes}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <span className="text-xl font-bold">
                  K
                </span>
              </div>

            </div>
          </div>

          {/* Total Marks */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Exam Marks
                </p>

                <p className="mt-2 text-3xl font-bold text-orange-600">
                  {stats.totalMarks}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <span className="text-xl font-bold">
                  M
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* ======================================
            EXAM FORM
        ====================================== */}

        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}

          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editingId !== null
                    ? "Update Exam"
                    : "Create New Exam"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editingId !== null
                    ? "Modify the selected examination details."
                    : "Create an examination and assign it to a course and class."}
                </p>
              </div>

              {editingId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Exam #{editingId}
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

              {/* Exam Name */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Exam Name
                </label>

                <input
                  type="text"
                  name="exam_name"
                  placeholder="e.g. Mid Term Examination"
                  value={formData.exam_name}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Exam Date */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Exam Date
                </label>

                <input
                  type="date"
                  name="exam_date"
                  value={formData.exam_date}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Course */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course
                </label>

                <select
                  name="course_id"
                  value={formData.course_id}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">
                    Select Course
                  </option>

                  {courses.map(
                    (course) => (
                      <option
                        key={course.id}
                        value={course.id}
                      >
                        {course.course_name}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Class */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Class
                </label>

                <select
                  name="class_id"
                  value={formData.class_id}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">
                    Select Class
                  </option>

                  {classes.map(
                    (cls) => (
                      <option
                        key={cls.id}
                        value={cls.id}
                      >
                        {cls.class_name ||
                          cls.name ||
                          `Class ${cls.id}`}
                        {cls.section
                          ? ` - ${cls.section}`
                          : ""}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Total Marks */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Total Marks
                </label>

                <input
                  type="number"
                  name="total_marks"
                  placeholder="e.g. 100"
                  min="1"
                  value={formData.total_marks}
                  onChange={handleChange}
                  required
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
                  className="h-11 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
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
                  ? "Processing..."
                  : editingId !== null
                  ? "Update Exam"
                  : "Create Exam"}
              </button>

            </div>

          </form>
        </div>

        {/* ======================================
            EXAMS TABLE
        ====================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}

          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Exams
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all scheduled examinations.
                </p>
              </div>

              {/* Search */}

              <div className="w-full lg:w-80">
                <input
                  type="text"
                  placeholder="Search exam, course, class..."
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

            <table className="w-full min-w-[950px]">

              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Exam
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Date
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Course
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Class
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Marks
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {/* Loading */}

                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center">

                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                        <p className="mt-3 text-sm text-slate-500">
                          Loading exams...
                        </p>

                      </div>
                    </td>
                  </tr>
                ) : filteredExams.length > 0 ? (

                  filteredExams.map(
                    (exam) => (
                      <tr
                        key={exam.id}
                        className="group transition hover:bg-slate-50/70"
                      >

                        {/* Exam */}

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                              {exam.exam_name
                                ?.charAt(0)
                                ?.toUpperCase() ||
                                "E"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {exam.exam_name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Exam ID: {exam.id}
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* Date */}

                        <td className="px-6 py-4">

                          <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                            {formatDate(
                              exam.exam_date
                            )}
                          </span>

                        </td>

                        {/* Course */}

                        <td className="px-6 py-4">

                          {exam.Course ? (
                            <div>
                              <p className="font-medium text-slate-700">
                                {
                                  exam.Course
                                    .course_name
                                }
                              </p>

                              <p className="text-xs text-slate-400">
                                Course
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-slate-400">
                              Course #
                              {exam.course_id ||
                                "N/A"}
                            </span>
                          )}

                        </td>

                        {/* Class */}

                        <td className="px-6 py-4">

                          {exam.Class ? (
                            <div>
                              <p className="font-medium text-slate-700">
                                {exam.Class
                                  .class_name ||
                                  exam.Class
                                    .name ||
                                  `Class ${
                                    exam.class_id ||
                                    ""
                                  }`}
                              </p>

                              {exam.Class
                                .section && (
                                <p className="text-xs text-slate-400">
                                  Section{" "}
                                  {
                                    exam.Class
                                      .section
                                  }
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-sm text-slate-400">
                              Class #
                              {exam.class_id ||
                                "N/A"}
                            </span>
                          )}

                        </td>

                        {/* Marks */}

                        <td className="px-6 py-4">

                          <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                            {exam.total_marks ||
                              0}{" "}
                            Marks
                          </span>

                        </td>

                        {/* Actions */}

                        <td className="px-6 py-4">

                          <div className="flex flex-wrap justify-end gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(exam)
                              }
                              className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  exam.id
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

                  /* Empty */

                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl font-bold text-slate-400">
                          E
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No exams found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {search
                            ? "Try changing your search."
                            : "Create your first exam using the form above."}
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
            filteredExams.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-700">
                    {filteredExams.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-700">
                    {exams.length}
                  </span>{" "}
                  exams
                </p>

              </div>
            )}

        </div>
      </div>
    </div>
  );
}