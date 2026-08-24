"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

export default function TeacherProfile() {
  type Teacher = {
    name: string;
    email: string;
    phone?: string;
    qualification?: string;
    salary?: string;
    joining_date?: string;
  };

  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const token = Cookies.get("token");
        const res = await fetch(`${API_URL}/teacher/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (data.success) {
          setTeacher(data.data);
        }
      } catch (error) {
        console.error("PROFILE FETCH ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  if (loading) {
    return <div className="p-6 text-gray-600">Loading profile...</div>;
  }

  if (!teacher) {
    return <div className="p-6 text-red-600">Failed to load profile.</div>;
  }

  return (
    <div className="p-6 text-black bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Teacher Profile</h1>

      <div className="max-w-md bg-white border p-6 rounded-lg shadow-sm">
        <div className="space-y-4">
          <ProfileField label="Name" value={teacher.name} />
          <ProfileField label="Email" value={teacher.email} />
          <ProfileField label="Phone" value={teacher.phone} />
          <ProfileField label="Qualification" value={teacher.qualification} />
          <ProfileField label="Salary" value={teacher.salary} />
          <ProfileField label="Joining Date" value={teacher.joining_date} />
        </div>
      </div>
    </div>
  );
}

// Helper component for cleaner code
function ProfileField({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500 font-medium uppercase">{label}</p>
      <p className="text-lg font-semibold text-gray-800">{value || "N/A"}</p>
    </div>
  );
}