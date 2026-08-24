"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Course {
  id: number;
  course_name: string;
  course_code: string;
  total_marks: number;
}

export default function TeacherCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      const token = Cookies.get("token");

      if (!token) {
        setError("Token not found. Please login again.");
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_URL}/course/teacher`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Unable to fetch courses");
        return;
      }

      setCourses(data.data || []);
    } catch (error) {
      console.error("FETCH ERROR:", error);
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  if (loading) {
    return <div className="p-6 text-black">Loading courses...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-black">
      <h1 className="text-3xl font-bold">My Courses</h1>

      {error && (
        <div className="mt-4 bg-red-100 text-red-700 p-3 rounded">{error}</div>
      )}

      <div className="mt-5 bg-white border p-6 rounded shadow-sm">
        <h2 className="text-xl font-bold mb-4">Course List</h2>

        {courses.length === 0 ? (
          <p className="mt-3 text-gray-500">No courses available</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <div key={course.id} className="border p-4 rounded hover:bg-gray-50 transition">
                <h3 className="font-bold text-lg text-blue-600">{course.course_name}</h3>
                <p className="text-sm text-gray-600">Code: {course.course_code}</p>
                <p className="text-sm text-gray-600">Marks: {course.total_marks}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}