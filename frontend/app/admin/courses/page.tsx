"use client";

import { useEffect, useMemo, useState } from "react";
import API_URL from "@/config/api";

type CourseForm = {
  course_name: string;
  course_code: string;
  teacher_id: string;
  class_id: string;
  total_marks: number;
  status: boolean;
};

export default function CoursesPage() {
  const initialForm: CourseForm = {
    course_name: "",
    course_code: "",
    teacher_id: "",
    class_id: "",
    total_marks: 100,
    status: true,
  };

  const [coursesList, setCoursesList] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);

  const [form, setForm] = useState<CourseForm>(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // =========================
  // Fetch Courses
  // =========================
  const fetchCourses = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/course/all`);
      const result = await res.json();

      setCoursesList(
        Array.isArray(result)
          ? result
          : result.data || []
      );
    } catch (error) {
      console.log("Courses fetch error:", error);
      setCoursesList([]);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Fetch Teachers
  // =========================
  const fetchTeachers = async () => {
    try {
      const res = await fetch(`${API_URL}/teacher/all`);
      const result = await res.json();

      console.log("Teacher API Response:", result);

      if (Array.isArray(result)) {
        setTeachers(result);
      } else if (Array.isArray(result.data)) {
        setTeachers(result.data);
      } else if (Array.isArray(result.teachers)) {
        setTeachers(result.teachers);
      } else {
        setTeachers([]);
      }
    } catch (error) {
      console.log("Teacher fetch error:", error);
      setTeachers([]);
    }
  };

  // =========================
  // Fetch Classes
  // =========================
  const fetchClasses = async () => {
    try {
      const res = await fetch(`${API_URL}/class/all`);
      const result = await res.json();

      setClasses(result.data || result || []);
    } catch (error) {
      console.log("Class fetch error:", error);
      setClasses([]);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
    fetchClasses();
  }, []);

  // =========================
  // Statistics
  // =========================
  const stats = useMemo(() => {
    const active = coursesList.filter(
      (item) => item.status
    ).length;

    const inactive = coursesList.filter(
      (item) => !item.status
    ).length;

    return {
      total: coursesList.length,
      active,
      inactive,
    };
  }, [coursesList]);

  // =========================
  // Filter Courses
  // =========================
  const filteredCourses = useMemo(() => {
    return coursesList.filter((item) => {
      const courseName =
        item.course_name?.toLowerCase() || "";

      const courseCode =
        item.course_code?.toLowerCase() || "";

      const teacherName =
        item.Teacher?.name?.toLowerCase() || "";

      const className =
        item.Class?.class_name?.toLowerCase() || "";

      const section =
        item.Class?.section?.toLowerCase() || "";

      const searchValue = search.toLowerCase();

      const matchesSearch =
        courseName.includes(searchValue) ||
        courseCode.includes(searchValue) ||
        teacherName.includes(searchValue) ||
        className.includes(searchValue) ||
        section.includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" && item.status) ||
        (statusFilter === "Inactive" && !item.status);

      return matchesSearch && matchesStatus;
    });
  }, [coursesList, search, statusFilter]);

  // =========================
  // Create / Update
  // =========================
  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const url =
        editId !== null
          ? `${API_URL}/course/update/${editId}`
          : `${API_URL}/course/create`;

      const method =
        editId !== null ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          course_name: form.course_name,
          course_code: form.course_code,
          teacher_id: form.teacher_id
            ? Number(form.teacher_id)
            : null,
          class_id: Number(form.class_id),
          total_marks: Number(form.total_marks),
          status: form.status,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        alert(
          editId !== null
            ? "Course updated successfully"
            : "Course added successfully"
        );

        setForm(initialForm);
        setEditId(null);

        await fetchCourses();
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
      course_name: item.course_name || "",
      course_code: item.course_code || "",
      teacher_id: item.teacher_id
        ? String(item.teacher_id)
        : "",
      class_id: item.class_id
        ? String(item.class_id)
        : "",
      total_marks: item.total_marks || 100,
      status: item.status ?? true,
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
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      const res = await fetch(
        `${API_URL}/course/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const result = await res.json();

      if (res.ok) {
        alert("Course deleted successfully");
        fetchCourses();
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
              Course Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, assign and manage university courses.
            </p>

          </div>

          <div className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm sm:w-fit">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Courses
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.total}
            </p>

          </div>

        </div>


        {/* ======================================
            STAT CARDS
        ====================================== */}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Total */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-slate-500">
                  Total Courses
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                <span className="text-xl font-bold">
                  C
                </span>

              </div>

            </div>

          </div>


          {/* Active */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-slate-500">
                  Active Courses
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.active}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">

                <span className="text-xl">
                  ✓
                </span>

              </div>

            </div>

          </div>


          {/* Inactive */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-slate-500">
                  Inactive Courses
                </p>

                <p className="mt-2 text-3xl font-bold text-red-600">
                  {stats.inactive}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">

                <span className="text-xl">
                  ×
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ======================================
            COURSE FORM
        ====================================== */}

        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <h2 className="text-lg font-semibold text-slate-900">

                  {editId !== null
                    ? "Update Course"
                    : "Add New Course"}

                </h2>

                <p className="text-sm text-slate-500">

                  {editId !== null
                    ? "Modify the selected course information."
                    : "Create a course and assign it to a class and teacher."}

                </p>

              </div>

              {editId !== null && (

                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">

                  Editing Course #{editId}

                </span>

              )}

            </div>

          </div>


          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {/* Course Name */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Name
                </label>

                <input
                  type="text"
                  value={form.course_name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      course_name: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  placeholder="e.g. Mathematics"
                  required
                />

              </div>


              {/* Course Code */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Code
                </label>

                <input
                  type="text"
                  value={form.course_code}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      course_code: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm uppercase text-slate-700 outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  placeholder="e.g. MATH-101"
                  required
                />

              </div>


              {/* Teacher */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Assign Teacher
                </label>

                <select
                  value={form.teacher_id}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      teacher_id: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >

                  <option value="">
                    Select Teacher (Optional)
                  </option>

                  {teachers.map((teacher: any) => (

                    <option
                      key={teacher.id}
                      value={teacher.id}
                    >
                      {teacher.name}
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
                    Select Class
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


              {/* Total Marks */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Total Marks
                </label>

                <input
                  type="number"
                  min="1"
                  value={form.total_marks}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      total_marks: Number(
                        e.target.value
                      ),
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  required
                />

              </div>


              {/* Status */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Course Status
                </label>

                <select
                  value={
                    form.status ? "true" : "false"
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status:
                        e.target.value === "true",
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                >

                  <option value="true">
                    Active
                  </option>

                  <option value="false">
                    Inactive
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
                  ? "Update Course"
                  : "Add Course"}

              </button>

            </div>

          </form>

        </div>


        {/* ======================================
            COURSES LIST
        ====================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* List Header */}

          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

              <div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Courses
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all registered courses.
                </p>

              </div>


              {/* Filters */}

              <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:w-auto">

                <input
                  type="text"
                  placeholder="Search course, code, teacher..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:min-w-[260px]"
                />

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:bg-white sm:min-w-[150px]"
                >

                  <option value="All">
                    All Status
                  </option>

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>

              </div>

            </div>

          </div>


          {/* ======================================
              DESKTOP TABLE
          ====================================== */}

          <div className="hidden lg:block overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-slate-100 bg-slate-50/80">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Course
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Code
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Teacher
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Class
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Marks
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
                      colSpan={7}
                      className="px-6 py-16 text-center"
                    >

                      <div className="flex flex-col items-center">

                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                        <p className="mt-3 text-sm text-slate-500">
                          Loading courses...
                        </p>

                      </div>

                    </td>

                  </tr>

                ) : filteredCourses.length > 0 ? (

                  filteredCourses.map(
                    (item: any) => (

                      <tr
                        key={item.id}
                        className="transition hover:bg-slate-50/70"
                      >

                        {/* Course */}

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                              {item.course_name
                                ?.charAt(0)
                                ?.toUpperCase() ||
                                "C"}
                            </div>

                            <div>

                              <p className="font-semibold text-slate-800">
                                {item.course_name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Course ID: {item.id}
                              </p>

                            </div>

                          </div>

                        </td>


                        {/* Code */}

                        <td className="px-6 py-4">

                          <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
                            {item.course_code}
                          </span>

                        </td>


                        {/* Teacher */}

                        <td className="px-6 py-4">

                          {item.Teacher ? (

                            <div>

                              <p className="font-medium text-slate-700">
                                {item.Teacher.name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Instructor
                              </p>

                            </div>

                          ) : (

                            <span className="text-sm text-slate-400">
                              Not Assigned
                            </span>

                          )}

                        </td>


                        {/* Class */}

                        <td className="px-6 py-4">

                          {item.Class ? (

                            <div>

                              <p className="font-medium text-slate-700">
                                {item.Class.class_name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Section {item.Class.section}
                              </p>

                            </div>

                          ) : (

                            <span className="text-sm text-slate-400">
                              Not Assigned
                            </span>

                          )}

                        </td>


                        {/* Marks */}

                        <td className="px-6 py-4">

                          <span className="font-semibold text-slate-700">
                            {item.total_marks}
                          </span>

                        </td>


                        {/* Status */}

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                              item.status
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                : "bg-red-50 text-red-700 ring-1 ring-red-200"
                            }`}
                          >

                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                item.status
                                  ? "bg-emerald-500"
                                  : "bg-red-500"
                              }`}
                            />

                            {item.status
                              ? "Active"
                              : "Inactive"}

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
                      colSpan={7}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                          C
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No courses found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or status filter.
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>


          {/* ======================================
              MOBILE / TABLET CARDS
          ====================================== */}

          <div className="block p-4 lg:hidden">

            {loading ? (

              <div className="flex flex-col items-center py-16">

                <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                <p className="mt-3 text-sm text-slate-500">
                  Loading courses...
                </p>

              </div>

            ) : filteredCourses.length > 0 ? (

              <div className="space-y-4">

                {filteredCourses.map(
                  (item: any) => (

                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                    >

                      {/* Card Header */}

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-3">

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                            {item.course_name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "C"}
                          </div>

                          <div className="min-w-0">

                            <h3 className="truncate font-semibold text-slate-800">
                              {item.course_name}
                            </h3>

                            <p className="text-xs text-slate-400">
                              Course ID: {item.id}
                            </p>

                          </div>

                        </div>


                        {/* Status */}

                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            item.status
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >

                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.status
                                ? "bg-emerald-500"
                                : "bg-red-500"
                            }`}
                          />

                          {item.status
                            ? "Active"
                            : "Inactive"}

                        </span>

                      </div>


                      {/* Course Details */}

                      <div className="mt-4 grid grid-cols-2 gap-3">

                        {/* Course Code */}

                        <div className="rounded-xl bg-slate-50 p-3">

                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Course Code
                          </p>

                          <p className="mt-1 truncate text-sm font-semibold text-slate-700">
                            {item.course_code || "N/A"}
                          </p>

                        </div>


                        {/* Total Marks */}

                        <div className="rounded-xl bg-slate-50 p-3">

                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Total Marks
                          </p>

                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {item.total_marks}
                          </p>

                        </div>


                        {/* Teacher */}

                        <div className="rounded-xl bg-slate-50 p-3">

                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Teacher
                          </p>

                          <p className="mt-1 truncate text-sm font-semibold text-slate-700">
                            {item.Teacher?.name ||
                              "Not Assigned"}
                          </p>

                        </div>


                        {/* Class */}

                        <div className="rounded-xl bg-slate-50 p-3">

                          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Class
                          </p>

                          <p className="mt-1 truncate text-sm font-semibold text-slate-700">
                            {item.Class
                              ? `${item.Class.class_name} - ${item.Class.section}`
                              : "Not Assigned"}
                          </p>

                        </div>

                      </div>


                      {/* Actions */}

                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">

                        <button
                          onClick={() =>
                            handleEdit(item)
                          }
                          className="h-10 rounded-xl border border-blue-200 bg-blue-50 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 active:scale-[0.98]"
                        >
                          Edit Course
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(item.id)
                          }
                          className="h-10 rounded-xl border border-red-200 bg-red-50 text-sm font-semibold text-red-600 transition hover:bg-red-100 active:scale-[0.98]"
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  )
                )}

              </div>

            ) : (

              <div className="flex flex-col items-center py-16 text-center">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                  C
                </div>

                <h3 className="mt-4 font-semibold text-slate-800">
                  No courses found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or status filter.
                </p>

              </div>

            )}

          </div>


          {/* ======================================
              FOOTER
          ====================================== */}

          {!loading &&
            filteredCourses.length > 0 && (

              <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:px-6">

                <p className="text-sm text-slate-500">

                  Showing{" "}

                  <span className="font-semibold text-slate-700">
                    {filteredCourses.length}
                  </span>{" "}

                  of{" "}

                  <span className="font-semibold text-slate-700">
                    {coursesList.length}
                  </span>{" "}

                  courses

                </p>

              </div>

            )}

        </div>

      </div>

    </div>
  );
}