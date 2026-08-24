"use client";

import Cookies from "js-cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API_URL from "@/config/api";

export default function TeacherDashboard() {
  const [teacherName, setTeacherName] = useState("Teacher");
  const [data, setData] = useState({
    courses: 0,
    students: 0,
    exams: 0,
    results: 0,
  });
  const router = useRouter();

  useEffect(() => {
    // Cookie se teacher ka data read karna
    const userCookie = Cookies.get("user");
    if (userCookie) {
      try {
        const parsedUser = JSON.parse(userCookie);
        setTeacherName(parsedUser.full_name || parsedUser.name || parsedUser.username || "Teacher");
      } catch (error) {
        console.error("Error parsing user cookie:", error);
      }
    }

    const fetchDashboard = async () => {
      try {
        const token = Cookies.get("token");
        const headers = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        };

        // Fetching all in parallel for faster load
        const [courseRes, studentRes, examRes, resultRes] = await Promise.all([
          fetch(`${API_URL}/course/teacher`, { headers }),
          fetch(`${API_URL}/student/teacher`, { headers }),
          fetch(`${API_URL}/exam/teacher`, { headers }),
          fetch(`${API_URL}/result/teacher`, { headers }),
        ]);

        const courseData = await courseRes.json();
        const studentData = await studentRes.json();
        const examData = await examRes.json();
        const resultData = await resultRes.json();

        setData({
          courses: courseData.data?.length || courseData.length || 0,
          students: studentData.data?.length || studentData.length || 0,
          exams: examData.data?.length || examData.length || 0,
          results: resultData.data?.length || 0,
        });
      } catch (error) {
        console.error("DASHBOARD ERROR:", error);
      }
    };

    fetchDashboard();
  }, []);

  // Logout Function
  const handleLogout = () => {
    Cookies.remove("user");
    Cookies.remove("token");
    router.push("/login");
  };

  return (
    <div className="p-6 text-black bg-[#f6f8fc] min-h-screen">
      {/* Top Navbar with Logout */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-indigo-600"></span>
          <span className="text-sm font-bold tracking-wide text-slate-800">AKTI Teacher Portal</span>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 shadow-sm transition-all hover:bg-red-50 hover:border-red-300"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>

      {/* Welcome Banner */}
      <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#111c44] via-[#172b68] to-[#2349a0] p-6 sm:p-8 text-white shadow-xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100 backdrop-blur-md mb-3">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          Teacher Portal
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {teacherName}! 👋</h1>
        <p className="mt-2 text-sm text-blue-100/90 max-w-xl">
          Manage your courses, students, exams, and monitor academic records efficiently from your dashboard.
        </p>
      </div>

      {/* Dashboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Link href="/teacher/courses">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-500 font-medium text-sm">Total Courses</h2>
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">📚</div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">{data.courses}</h1>
            <p className="text-xs text-slate-400 mt-2">Manage assigned courses</p>
          </div>
        </Link>

        <Link href="/teacher/students">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-500 font-medium text-sm">Total Students</h2>
              <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">🎓</div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">{data.students}</h1>
            <p className="text-xs text-slate-400 mt-2">View enrolled students</p>
          </div>
        </Link>

        <Link href="/teacher/exams">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-500 font-medium text-sm">Total Exams</h2>
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">📝</div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">{data.exams}</h1>
            <p className="text-xs text-slate-400 mt-2">Manage assessments</p>
          </div>
        </Link>

        <Link href="/teacher/results">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-500 font-medium text-sm">Total Results</h2>
              <div className="h-10 w-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">📊</div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">{data.results}</h1>
            <p className="text-xs text-slate-400 mt-2">Review marks and grades</p>
          </div>
        </Link>

        <Link href="/teacher/profile">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
            <div className="flex items-center justify-between">
              <h2 className="text-slate-500 font-medium text-sm">Profile</h2>
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">⚙️</div>
            </div>
            <p className="font-semibold text-indigo-600 text-lg mt-3">View Teacher Profile</p>
            <p className="text-xs text-slate-400 mt-2">Manage account details</p>
          </div>
        </Link>
      </div>
    </div>
  );
}