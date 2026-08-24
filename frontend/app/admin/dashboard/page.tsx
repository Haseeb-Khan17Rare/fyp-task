"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Link from "next/link";

export default function AdminDashboard() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
    const [adminName, setAdminName] = useState("Admin");

    useEffect(() => {
        const token = Cookies.get("token");
        const userCookie = Cookies.get("user");
        const user = userCookie ? JSON.parse(userCookie) : {};

        if (!token || user.role !== "admin") {
            setIsAuthorized(false);
            router.push("/login");
        } else {
            setIsAuthorized(true);
            setAdminName(user.full_name || user.name || user.username || "Admin");
        }
    }, [router]);

    // Logout Function
    const handleLogout = () => {
        Cookies.remove("user");
        Cookies.remove("token");
        router.push("/login");
    };

    // Jab tak check ho raha hai, loader dikhayein
    if (isAuthorized === null || isAuthorized === false) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f6f8fc]">
                <p className="text-slate-600 font-medium">Verifying authorization...</p>
            </div>
        );
    }

    const menuItems = [
        { title: "Manage Students", path: "/admin/students", desc: "View and manage registered students", icon: "🎓" },
        { title: "Manage Teachers", path: "/admin/teachers", desc: "Handle teacher accounts and details", icon: "👨‍🏫" },
        { title: "Manage Courses", path: "/admin/courses", desc: "Add or modify academic courses", icon: "📚" },
        { title: "Manage Classes", path: "/admin/class", desc: "Create and organize class sections", icon: "🏫" },
        { title: "Manage Exams", path: "/admin/exams", desc: "Schedule and organize assessments", icon: "📝" },
        { title: "Manage Departments", path: "/admin/departments", desc: "Control university departments", icon: "🏛️" },
        { title: "Manage Attendance", path: "/admin/attendance", desc: "Monitor institutional attendance", icon: "📅" },
        { title: "Manage Results", path: "/admin/results", desc: "Publish and review student results", icon: "📊" },
        { title: "Admin Profile", path: "/admin/profile", desc: "Manage your administrator account", icon: "⚙️" },
    ];

    return (
        <div className="min-h-screen bg-[#f6f8fc] p-6 sm:p-8 lg:p-10 text-slate-900">
            {/* Top Navbar with Logout */}
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-blue-600"></span>
                    <span className="text-sm font-bold tracking-wide text-slate-800">AKTI Admin Portal</span>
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
                    Administrator Control Panel
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back, {adminName}! 👋</h1>
                <p className="mt-2 text-sm text-blue-100/90 max-w-xl">
                    Full system access enabled. Manage users, courses, results, and monitor overall portal operations smoothly.
                </p>
            </div>

            <h2 className="text-xl font-bold mb-5 text-slate-800">System Management</h2>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {menuItems.map((item, index) => (
                    <Link key={index} href={item.path}>
                        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all group">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                    {item.title}
                                </h2>
                                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
                                    {item.icon}
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 mt-2">{item.desc}</p>
                            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                                Open section →
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}