import { ChevronLeft, ChevronRight, Smile, Frown } from 'lucide-react';

interface CalendarProps {
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
  monthData: Record<string, { success: boolean; note?: string }>;
  onDateClick: (date: Date) => void;
  userColor: 'rose' | 'emerald';
}

export default function Calendar({
  currentMonth,
  onMonthChange,
  monthData,
  onDateClick,
  userColor,
}: CalendarProps) {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const prevMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getDayKey = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toISOString().split('T')[0];
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const isFutureDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date > today;
  };

  const getPrevMonthDays = () => {
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const prevMonth = new Date(firstDay.getTime() - 86400000);
    const daysInPrevMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 0).getDate();
    const daysToShow = firstDay.getDay();
    return Array.from({ length: daysToShow }).map((_, i) => {
      const day = daysInPrevMonth - daysToShow + i + 1;
      const date = new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day);
      return { day, date, isPrevMonth: true };
    });
  };

  const getNextMonthDays = () => {
    const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    const daysShown = firstDayOfMonth + daysInMonth;
    const remainingCells = 42 - daysShown;
    return Array.from({ length: remainingCells }).map((_, i) => {
      const day = i + 1;
      const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
      const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day);
      return { day, date, isNextMonth: true };
    });
  };

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-2 rounded-full hover:bg-white/50 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 rounded-full hover:bg-white/50 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-gray-600 text-sm py-2"
          >
            {day}
          </div>
        ))}

        {getPrevMonthDays().map((item) => (
          <button
            key={`prev-${item.day}`}
            onClick={() => onDateClick(item.date)}
            className="aspect-square rounded-2xl font-semibold transition-all transform hover:scale-105 text-gray-400 bg-gray-50/50 hover:bg-gray-100/50"
          >
            <span className="text-lg">{item.day}</span>
          </button>
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dayKey = getDayKey(day);
          const dayData = monthData[dayKey];
          const future = isFutureDate(day);
          const today = isToday(day);

          return (
            <button
              key={day}
              onClick={() => onDateClick(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
              className={`aspect-square rounded-2xl font-semibold transition-all transform hover:scale-105 relative ${
                dayData?.success
                  ? 'bg-gradient-to-br from-emerald-300 to-emerald-400 text-white shadow-md hover:shadow-lg'
                  : dayData?.success === false
                  ? 'bg-gradient-to-br from-rose-300 to-rose-400 text-white shadow-md hover:shadow-lg'
                  : future
                  ? 'bg-gray-100/50 text-gray-400 hover:bg-gray-100'
                  : 'bg-white/60 text-gray-700 hover:bg-white/90'
              } ${today ? 'ring-4 ring-amber-400 ring-opacity-50' : ''}`}
            >
              <span className="text-lg">{day}</span>
              {dayData?.success && (
                <Smile className="w-4 h-4 absolute bottom-1 right-1 opacity-80" />
              )}
              {dayData?.success === false && (
                <Frown className="w-4 h-4 absolute bottom-1 right-1 opacity-80" />
              )}
            </button>
          );
        })}

        {getNextMonthDays().map((item) => (
          <button
            key={`next-${item.day}`}
            onClick={() => onDateClick(item.date)}
            className="aspect-square rounded-2xl font-semibold transition-all transform hover:scale-105 text-gray-400 bg-gray-50/50 hover:bg-gray-100/50"
          >
            <span className="text-lg">{item.day}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
