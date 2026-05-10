import { PlayCircle, Award, Clock } from 'lucide-react';

const StudentDashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-indigo-800">Learning Progress</h1>
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-3xl text-white">
        <h2 className="text-xl font-bold">Keep it up, Hoàng!</h2>
        <p className="opacity-80">You have completed 75% of your current course.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-indigo-50">
          <div className="flex items-center gap-2 mb-4 text-indigo-600 font-bold">
            <PlayCircle size={20} /> <span>Continue Learning</span>
          </div>
          <p className="font-medium">ReactJS Advanced - Module 4</p>
          <div className="w-full bg-gray-100 h-2 rounded-full mt-4">
            <div className="bg-indigo-600 h-full w-3/4 rounded-full"></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-yellow-50">
          <div className="flex items-center gap-2 mb-4 text-yellow-600 font-bold">
            <Award size={20} /> <span>Recent Badge</span>
          </div>
          <p className="font-medium">Clean Code Master - Level 1</p>
        </div>
      </div>
    </div>
  );
};
export default StudentDashboard;