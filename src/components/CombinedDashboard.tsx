import { Users, Zap, Target, TrendingUp } from 'lucide-react';
import { CombinedStats, WeeklyStats } from '../utils/storage';

interface CombinedDashboardProps {
  monthStats: CombinedStats;
  weekStats: WeeklyStats;
}

export default function CombinedDashboard({ monthStats, weekStats }: CombinedDashboardProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/60 backdrop-blur rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-6 h-6 text-purple-500" />
          <h3 className="text-xl font-bold text-gray-800">Our Journey Together</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl p-4">
            <p className="text-sm text-gray-700 font-medium mb-1">Aku's Wins</p>
            <p className="text-3xl font-bold text-rose-600">{monthStats.user1Success}</p>
            <p className="text-xs text-gray-600 mt-1">this month</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl p-4">
            <p className="text-sm text-gray-700 font-medium mb-1">Kamu's Wins</p>
            <p className="text-3xl font-bold text-emerald-600">{monthStats.user2Success}</p>
            <p className="text-xs text-gray-600 mt-1">this month</p>
          </div>
        </div>

        <div className="bg-white/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <p className="font-semibold text-gray-700">Both Clean Days</p>
            </div>
            <p className="text-2xl font-bold text-amber-600">{monthStats.bothSuccess}</p>
          </div>
          <p className="text-xs text-gray-600">
            {monthStats.totalDays} tracked • {monthStats.successRate}% together
          </p>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-teal-500" />
          <h3 className="text-lg font-bold text-gray-800">
            This Week <span className="text-sm text-gray-600">
              {formatDate(weekStats.weekStart)} - {formatDate(new Date(weekStats.weekStart.getTime() + 6 * 24 * 60 * 60 * 1000))}
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Aku</p>
            <p className="text-2xl font-bold text-rose-500">{weekStats.user1Success}</p>
            <p className="text-xs text-gray-500">of {weekStats.totalDays}</p>
          </div>

          <div className="text-center border-l-2 border-r-2 border-gray-200">
            <p className="text-xs text-gray-600 mb-1">Both 💪</p>
            <p className="text-2xl font-bold text-purple-600">{weekStats.bothSuccess}</p>
            <p className="text-xs text-gray-500">{weekStats.successRate}%</p>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Kamu</p>
            <p className="text-2xl font-bold text-emerald-500">{weekStats.user2Success}</p>
            <p className="text-xs text-gray-500">of {weekStats.totalDays}</p>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-300 to-pink-300 rounded-lg h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500"
            style={{ width: `${weekStats.successRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}
