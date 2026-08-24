"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import API_URL from "@/config/api";

export default function TeacherStudents() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = Cookies.get("token");

        const res = await fetch(`${API_URL}/student/teacher`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();

        if (data.success) {
          setStudents(data.data);
        }
      } catch (error) {
        console.error("STUDENT FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="p-6 text-black bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">My Students</h1>

      <div className="bg-white border rounded shadow-sm p-6">
        {loading ? (
          <p className="text-gray-500">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="text-gray-500">No students available</p>
        ) : (
          <div className="grid gap-3">
            {students.map((student) => (
              <div 
                key={student.id} 
                className="border-b pb-3 flex justify-between items-center hover:bg-gray-50 p-2 transition rounded"
              >
                <div>
                  <p className="font-bold text-lg text-gray-800">
                    {student.first_name} {student.last_name}
                  </p>
                  <p className="text-sm text-gray-500">Class ID: {student.class_id}</p>
                </div>
                <div className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                  Student
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}