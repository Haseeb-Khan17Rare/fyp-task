export default function TeacherPage() {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-green-700 mb-6">
          Teacher Dashboard
        </h1>
  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold">📚 My Courses</h2>
            <p className="text-gray-600 mt-2">
              Manage assigned courses.
            </p>
          </div>
  
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold">📝 Attendance</h2>
            <p className="text-gray-600 mt-2">
              Mark student attendance.
            </p>
          </div>
  
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold">📄 Exams</h2>
            <p className="text-gray-600 mt-2">
              Create and manage exams.
            </p>
          </div>
  
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold">🏆 Results</h2>
            <p className="text-gray-600 mt-2">
              Upload student results.
            </p>
          </div>
  
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold">👤 My Profile</h2>
            <p className="text-gray-600 mt-2">
              View and update profile.
            </p>
          </div>
        </div>
      </div>
    );
  }