import { useState, useEffect } from 'react';
import { Heart, Sparkles, Leaf } from 'lucide-react';
import Confetti from './components/Confetti';
import Calendar from './components/Calendar';
import DayModal from './components/DayModal';
import Dashboard from './components/Dashboard';
import CombinedDashboard from './components/CombinedDashboard';
import { getMonthData, saveDayData, DayData, calculateStreak, getMonthCombinedStats, getWeeklyCombinedStats } from './utils/storage';

function App() {
  const [currentUser, setCurrentUser] = useState<'user1' | 'user2'>('user1');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [monthData, setMonthData] = useState<Record<string, DayData>>({});
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    loadMonthData();
  }, [currentMonth, currentUser]);

  const loadMonthData = () => {
    const data = getMonthData(currentUser, currentMonth);
    setMonthData(data);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  const handleSaveDay = (success: boolean, note?: string) => {
    if (!selectedDate) return;

    saveDayData(currentUser, selectedDate, { success, note });
    loadMonthData();
    setSelectedDate(null);

    if (success) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const streak = calculateStreak(currentUser);
  const monthStats = getMonthCombinedStats(currentMonth);
  const weekStats = getWeeklyCombinedStats(currentMonth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-emerald-50">
      {showConfetti && <Confetti />}

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-8 h-8 text-rose-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Our Sugar-Free Journey
            </h1>
            <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
          </div>
          <p className="text-gray-600 text-lg">1 Year Challenge: No Sugar & No Flour</p>
        </header>

        <div className="backdrop-blur-lg bg-white/40 rounded-3xl shadow-xl border border-white/50 p-6 md:p-8 mb-6">
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setCurrentUser('user1')}
              className={`px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                currentUser === 'user1'
                  ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg'
                  : 'bg-white/60 text-gray-700 hover:bg-white/80'
              }`}
            >
              Aku 💕
            </button>
            <button
              onClick={() => setCurrentUser('user2')}
              className={`px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                currentUser === 'user2'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-white shadow-lg'
                  : 'bg-white/60 text-gray-700 hover:bg-white/80'
              }`}
            >
              Kamu 💚
            </button>
          </div>

          <CombinedDashboard monthStats={monthStats} weekStats={weekStats} />

          <div className="my-6 border-t-2 border-white/30" />

          <Dashboard
            monthData={monthData}
            streak={streak}
            userColor={currentUser === 'user1' ? 'rose' : 'emerald'}
          />

          <Calendar
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            monthData={monthData}
            onDateClick={handleDateClick}
            userColor={currentUser === 'user1' ? 'rose' : 'emerald'}
          />
        </div>

        <footer className="text-center text-gray-600 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-500" />
            Made with love for our healthy journey together
            <Leaf className="w-4 h-4 text-emerald-500" />
          </p>
        </footer>
      </div>

      {selectedDate && (
        <DayModal
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          onSave={handleSaveDay}
          userColor={currentUser === 'user1' ? 'rose' : 'emerald'}
        />
      )}
    </div>
  );
}

export default App;
