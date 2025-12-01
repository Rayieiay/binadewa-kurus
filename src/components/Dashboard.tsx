import { TrendingUp, Award, Target } from 'lucide-react';

interface DashboardProps {
  monthData: Record<string, { success: boolean; note?: string }>;
  streak: number;
  userColor: 'rose' | 'emerald';
}

export default function Dashboard({ monthData, streak, userColor }: DashboardProps) {
  const totalDays = Object.keys(monthData).length;
  const successDays = Object.values(monthData).filter((d) => d.success).length;
  const successRate = totalDays > 0 ? Math.round((successDays / totalDays) * 100) : 0;

  const colorClasses = {
    rose: {
      gradient: 'from-rose-400 to-pink-400',
      text: 'text-rose-500',
      bg: 'bg-rose-100',
    },
    emerald: {
      gradient: 'from-emerald-400 to-teal-400',
      text: 'text-emerald-500',
      bg: 'bg-emerald-100',
    },
  };

  const colors = colorClasses[userColor];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white/60 backdrop-blur rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-3 rounded-full ${colors.bg}`}>
            <TrendingUp className={`w-6 h-6 ${colors.text}`} />
          </div>
          <div>
            <p className="text-sm text-gray-600 font-medium">Current Streak</p>
            <p className="text-3xl font-bold text-gray-800">{streak}</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">days in a row! 🔥</p>
      </div>

      <div className="bg-white/60 backdrop-blur rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-3 rounded-full ${colors.bg}`}>
            <Award className={`w-6 h-6 ${colors.text}`} />
          </div>
          <div>
            <p className="text-sm text-gray-600 font-medium">Success Rate</p>
            <p className="text-3xl font-bold text-gray-800">{successRate}%</p>
          </div>
        </div>
        <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${colors.gradient} transition-all duration-500`}
            style={{ width: `${successRate}%` }}
          />
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-3 rounded-full ${colors.bg}`}>
            <Target className={`w-6 h-6 ${colors.text}`} />
          </div>
          <div>
            <p className="text-sm text-gray-600 font-medium">This Month</p>
            <p className="text-3xl font-bold text-gray-800">
              {successDays}/{totalDays}
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">clean days ✨</p>
      </div>
    </div>
  );
}
