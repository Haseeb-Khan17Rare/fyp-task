"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import API_URL from "@/config/api";

export default function TeacherExam() {
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const token = Cookies.get("token");
        const res = await fetch(`${API_URL}/exam/teacher`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (data.success) {
          setExams(data.data);
        }
      } catch (error) {
        console.error("EXAM FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  return (
    <div className="p-6 text-black bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold">My Exams</h1>

      <div className="mt-5 bg-white border rounded p-6 shadow-sm">
        {loading ? (
          <p className="text-gray-500">Loading exams...</p>
        ) : exams.length === 0 ? (
          <p className="text-gray-500">No exams scheduled</p>
        ) : (
          <div className="grid gap-4">
            {exams.map((exam) => (
              <div key={exam.id} className="border-b p-4 hover:bg-gray-50 transition rounded">
                <h2 className="font-bold text-xl text-blue-600">{exam.exam_name}</h2>
                <div className="mt-2 text-sm text-gray-700 grid grid-cols-2 gap-2">
                  <p><span className="font-semibold">Course:</span> {exam.Course?.course_name || "N/A"}</p>
                  <p><span className="font-semibold">Code:</span> {exam.Course?.course_code || "N/A"}</p>
                  <p><span className="font-semibold">Class:</span> {exam.Class?.class_name} {exam.Class?.section}</p>
                  <p><span className="font-semibold">Date:</span> {exam.exam_date}</p>
                  <p><span className="font-semibold">Total Marks:</span> {exam.total_marks}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}