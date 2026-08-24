"use client";

import React, { useEffect, useMemo, useState } from "react";
import API_URL from "@/config/api";

interface Result {
  id: number;
  student_id: number;
  exam_id: number;
  marks_obtained: number;
  remarks?: string;
  Student?: any;
  Exam?: any;
}

interface ResultFormData {
  student_id: string;
  exam_id: string;
  marks_obtained: string;
  remarks: string;
}

export default function ResultManagement() {
  const initialForm: ResultFormData = {
    student_id: "",
    exam_id: "",
    marks_obtained: "",
    remarks: "",
  };

  const [results, setResults] = useState<Result[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);

  const [formData, setFormData] =
    useState<ResultFormData>(initialForm);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [search, setSearch] = useState("");

  // ==========================================
  // AUTH HEADERS
  // ==========================================
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
    };
  };

  // ==========================================
  // FETCH RESULTS
  // ==========================================
  const fetchResults = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/result/all`,
        {
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch results");
      }

      const data = await response.json();

      setResults(
        Array.isArray(data)
          ? data
          : data.data || []
      );
    } catch (err: any) {
      console.error("Results fetch error:", err);

      setError(
        err.message || "Failed to fetch results"
      );

      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FETCH STUDENTS
  // ==========================================
  const fetchStudents = async () => {
    try {
      const response = await fetch(
        `${API_URL}/student/all`,
        {
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      setStudents(
        Array.isArray(data)
          ? data
          : data.data || []
      );
    } catch (err) {
      console.error(
        "Students fetch error:",
        err
      );

      setStudents([]);
    }
  };

  // ==========================================
  // FETCH EXAMS
  // ==========================================
  const fetchExams = async () => {
    try {
      const response = await fetch(
        `${API_URL}/exam/all`,
        {
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      setExams(
        Array.isArray(data)
          ? data
          : data.data || []
      );
    } catch (err) {
      console.error(
        "Exams fetch error:",
        err
      );

      setExams([]);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================
  useEffect(() => {
    fetchResults();
    fetchStudents();
    fetchExams();
  }, []);

  // ==========================================
  // STATISTICS
  // ==========================================
  const stats = useMemo(() => {
    const total = results.length;

    const average =
      total > 0
        ? results.reduce(
            (sum, item) =>
              sum + Number(item.marks_obtained || 0),
            0
          ) / total
        : 0;

    const passed = results.filter(
      (item) =>
        Number(item.marks_obtained || 0) >= 50
    ).length;

    const failed = total - passed;

    return {
      total,
      average: average.toFixed(1),
      passed,
      failed,
    };
  }, [results]);

  // ==========================================
  // SEARCH
  // ==========================================
  const filteredResults = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return results;

    return results.filter((item) => {
      const studentName = item.Student
        ? `${item.Student.first_name || ""} ${
            item.Student.last_name || ""
          }`.toLowerCase()
        : "";

      const examName =
        item.Exam?.exam_name?.toLowerCase() || "";

      const marks = String(
        item.marks_obtained || ""
      ).toLowerCase();

      const remarks =
        item.remarks?.toLowerCase() || "";

      return (
        studentName.includes(value) ||
        examName.includes(value) ||
        marks.includes(value) ||
        remarks.includes(value)
      );
    });
  }, [results, search]);

  // ==========================================
  // HANDLE INPUT
  // ==========================================
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // SUBMIT CREATE / UPDATE
  // ==========================================
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const url =
        editingId !== null
          ? `${API_URL}/result/update/${editingId}`
          : `${API_URL}/result/create`;

      const method =
        editingId !== null ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify({
          student_id: Number(formData.student_id),
          exam_id: Number(formData.exam_id),
          marks_obtained: Number(
            formData.marks_obtained
          ),
          remarks: formData.remarks,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            (editingId !== null
              ? "Failed to update result"
              : "Failed to create result")
        );
      }

      alert(
        editingId !== null
          ? "Result updated successfully"
          : "Result added successfully"
      );

      setFormData(initialForm);
      setEditingId(null);

      await fetchResults();
    } catch (err: any) {
      console.error(err);

      setError(
        err.message || "Operation failed"
      );

      alert(
        err.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // EDIT
  // ==========================================
  const handleEdit = (result: Result) => {
    setEditingId(result.id);

    setFormData({
      student_id: String(result.student_id),
      exam_id: String(result.exam_id),
      marks_obtained: String(
        result.marks_obtained
      ),
      remarks: result.remarks || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // CANCEL EDIT
  // ==========================================
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  // ==========================================
  // DELETE
  // ==========================================
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this result?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/result/delete/${id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to delete result"
        );
      }

      alert("Result deleted successfully");

      await fetchResults();
    } catch (err: any) {
      console.error(err);

      setError(
        err.message || "Failed to delete result"
      );

      alert(
        err.message ||
          "Something went wrong while deleting"
      );
    }
  };

  // ==========================================
  // GET STUDENT NAME
  // ==========================================
  const getStudentName = (result: Result) => {
    if (result.Student) {
      return `${result.Student.first_name || ""} ${
        result.Student.last_name || ""
      }`.trim();
    }

    const student = students.find(
      (item) => item.id === result.student_id
    );

    if (student) {
      return `${student.first_name || ""} ${
        student.last_name || ""
      }`.trim();
    }

    return `Student #${result.student_id}`;
  };

  // ==========================================
  // GET EXAM NAME
  // ==========================================
  const getExamName = (result: Result) => {
    if (result.Exam?.exam_name) {
      return result.Exam.exam_name;
    }

    const exam = exams.find(
      (item) => item.id === result.exam_id
    );

    return (
      exam?.exam_name ||
      `Exam #${result.exam_id}`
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
              Result Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Add, update and manage student examination results.
            </p>
          </div>

          {/* Total */}
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Results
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
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="font-bold text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </div>
        )}

        {/* ======================================
            STAT CARDS
        ====================================== */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Results
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  R
                </span>
              </div>

            </div>
          </div>

          {/* Average */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Average Marks
                </p>

                <p className="mt-2 text-3xl font-bold text-blue-600">
                  {stats.average}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  %
                </span>
              </div>

            </div>
          </div>

          {/* Passed */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Passed
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.passed}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <span className="text-xl font-bold">
                  ✓
                </span>
              </div>

            </div>
          </div>

          {/* Failed */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Failed
                </p>

                <p className="mt-2 text-3xl font-bold text-red-600">
                  {stats.failed}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <span className="text-xl font-bold">
                  ×
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* ======================================
            RESULT FORM
        ====================================== */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editingId !== null
                    ? "Update Result"
                    : "Add New Result"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editingId !== null
                    ? "Modify the selected student result."
                    : "Add marks and remarks for a student examination."}
                </p>
              </div>

              {editingId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Result #{editingId}
                </span>
              )}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Student */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Student
                </label>

                <select
                  name="student_id"
                  value={formData.student_id}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">
                    Select Student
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

              {/* Exam */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Exam
                </label>

                <select
                  name="exam_id"
                  value={formData.exam_id}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="">
                    Select Exam
                  </option>

                  {exams.map((exam: any) => (
                    <option
                      key={exam.id}
                      value={exam.id}
                    >
                      {exam.exam_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Marks */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Marks Obtained
                </label>

                <input
                  type="number"
                  step="any"
                  min="0"
                  name="marks_obtained"
                  placeholder="e.g. 85"
                  value={formData.marks_obtained}
                  onChange={handleChange}
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Remarks */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Remarks
                </label>

                <input
                  type="text"
                  name="remarks"
                  placeholder="Optional remarks"
                  value={formData.remarks}
                  onChange={handleChange}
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
                  className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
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
                  ? "Update Result"
                  : "Add Result"}
              </button>
            </div>
          </form>
        </div>

        {/* ======================================
            RESULTS TABLE
        ====================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Student Results
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all examination results.
                </p>
              </div>

              {/* Search */}
              <div className="w-full lg:max-w-sm">
                <input
                  type="text"
                  placeholder="Search student, exam, marks..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>
          </div>

          {/* ======================================
              RESPONSIVE TABLE
          ====================================== */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    ID
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Student
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Exam
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Marks
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Remarks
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
                          Loading results...
                        </p>

                      </div>
                    </td>
                  </tr>
                ) : filteredResults.length > 0 ? (

                  filteredResults.map(
                    (result) => {

                      const marks =
                        Number(
                          result.marks_obtained || 0
                        );

                      const passed = marks >= 50;

                      return (
                        <tr
                          key={result.id}
                          className="group transition hover:bg-slate-50/70"
                        >

                          {/* ID */}
                          <td className="px-6 py-4">

                            <span className="font-semibold text-slate-500">
                              #{result.id}
                            </span>

                          </td>

                          {/* Student */}
                          <td className="px-6 py-4">

                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                                {getStudentName(
                                  result
                                )
                                  ?.charAt(0)
                                  ?.toUpperCase() ||
                                  "S"}
                              </div>

                              <div>
                                <p className="font-semibold text-slate-800">
                                  {getStudentName(
                                    result
                                  )}
                                </p>

                                <p className="text-xs text-slate-400">
                                  Student ID:{" "}
                                  {result.student_id}
                                </p>
                              </div>

                            </div>

                          </td>

                          {/* Exam */}
                          <td className="px-6 py-4">

                            <div>
                              <p className="font-medium text-slate-700">
                                {getExamName(result)}
                              </p>

                              <p className="text-xs text-slate-400">
                                Exam ID:{" "}
                                {result.exam_id}
                              </p>
                            </div>

                          </td>

                          {/* Marks */}
                          <td className="px-6 py-4">

                            <div className="flex items-center gap-2">

                              <span
                                className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-bold ${
                                  passed
                                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                    : "bg-red-50 text-red-700 ring-1 ring-red-200"
                                }`}
                              >
                                {marks}
                              </span>

                              <span
                                className={`text-xs font-semibold ${
                                  passed
                                    ? "text-emerald-600"
                                    : "text-red-600"
                                }`}
                              >
                                {passed
                                  ? "Pass"
                                  : "Fail"}
                              </span>

                            </div>

                          </td>

                          {/* Remarks */}
                          <td className="px-6 py-4">

                            {result.remarks ? (
                              <p className="max-w-[220px] truncate text-sm text-slate-600">
                                {result.remarks}
                              </p>
                            ) : (
                              <span className="text-sm text-slate-400">
                                No remarks
                              </span>
                            )}

                          </td>

                          {/* Actions */}
                          <td className="px-6 py-4">

                            {/* IMPORTANT:
                                flex-nowrap keeps buttons
                                together on mobile/table
                            */}
                            <div className="flex min-w-max justify-end gap-2">

                              <button
                                type="button"
                                onClick={() =>
                                  handleEdit(result)
                                }
                                className="whitespace-nowrap rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(
                                    result.id
                                  )
                                }
                                className="whitespace-nowrap rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                              >
                                Delete
                              </button>

                            </div>

                          </td>
                        </tr>
                      );
                    }
                  )

                ) : (

                  /* No Results */
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl font-bold text-slate-400">
                          R
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No results found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {search
                            ? "Try changing your search."
                            : "No examination results have been added yet."}
                        </p>

                      </div>

                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* ======================================
              FOOTER
          ====================================== */}
          {!loading &&
            filteredResults.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-700">
                    {filteredResults.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-700">
                    {results.length}
                  </span>{" "}
                  results
                </p>

              </div>
            )}
        </div>
      </div>
    </div>
  );
}