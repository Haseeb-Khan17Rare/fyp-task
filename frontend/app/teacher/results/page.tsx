"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

export default function TeacherResults() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = Cookies.get("token");

        const response = await fetch(`${API_URL}/result/teacher`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (data.success) {
          setResults(data.data);
        }
      } catch (error) {
        console.error("RESULT FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-gray-600">
        Loading Results...
      </div>
    );
  }

  return (
    <div className="p-6 text-black bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Teacher Results
      </h1>

      {results.length === 0 ? (
        <div className="bg-white border p-6 rounded shadow-sm text-gray-500">
          No results available
        </div>
      ) : (
        <div className="space-y-6">
          {results.map((exam, index) => (
            <div 
              key={index}
              className="bg-white border p-6 rounded-lg shadow-sm"
            >
              <h2 className="text-xl font-bold text-blue-600">
                {exam.exam_name}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Course: {exam.Course?.course_name || "N/A"}
              </p>

              <div className="space-y-3">
                {exam.Results?.map((result: any) => (
                  <div 
                    key={result.id}
                    className="border-t pt-3 flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm gap-2"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        Student: {result.Student?.first_name} {result.Student?.last_name}
                      </p>
                      <p className="text-gray-500">
                        Remarks: {result.remarks || "N/A"}
                      </p>
                    </div>
                    <div className="bg-gray-100 px-3 py-1 rounded font-medium text-gray-700 w-fit">
                      Marks: <span className="text-blue-600 font-bold">{result.marks_obtained}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}