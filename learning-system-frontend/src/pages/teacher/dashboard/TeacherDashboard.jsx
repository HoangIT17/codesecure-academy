import { Calendar, Users, CheckCircle } from 'lucide-react';

const TeacherDashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-emerald-800">Instructor Workspace</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex items-center gap-4">
          <Calendar className="text-emerald-600" />
          <div>
            <p className="text-sm text-emerald-600">Classes Today</p>
            <p className="text-xl font-bold">4 Classes</p>
          </div>
        </div>
        <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 flex items-center gap-4">
          <CheckCircle className="text-orange-600" />
          <div>
            <p className="text-sm text-orange-600">Pending Grades</p>
            <p className="text-xl font-bold">12 Assignments</p>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl border">
        <h3 className="font-bold mb-4">Upcoming Classes</h3>
        <ul className="space-y-3">
          <li className="p-3 bg-gray-50 rounded-lg flex justify-between">
            <span>Java Backend - K15</span>
            <span className="text-emerald-600 font-bold">08:00 AM - 10:00 AM</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default TeacherDashboard;