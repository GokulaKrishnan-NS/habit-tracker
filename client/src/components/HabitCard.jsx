import React from 'react';
import { getYYYYMMDD } from '../utils/utils';

function HabitCard({ habit, onToggle, onEdit }) {
  const todayStr = getYYYYMMDD(new Date());
  const isCompletedToday = habit.progress && habit.progress.includes(todayStr);

  return (
    <li
      className={`flex items-center justify-between bg-slate-50 dark:bg-slate-800 rounded-xl p-2 sm:p-3 hover:bg-slate-100 dark:hover:bg-sky-900/40 hover:scale-[1.01] transition-all duration-300 ease-out border border-slate-200 dark:border-transparent hover:border-sky-500/30 ${isCompletedToday ? 'border-l-4 border-l-green-500' : ''}`}
    >
      <div className="flex items-center space-x-2 sm:space-x-3 overflow-hidden">
        <input
          type="checkbox"
          checked={isCompletedToday}
          onChange={() => onToggle(habit.id)}
          className="w-4 h-4 sm:w-5 sm:h-5 accent-sky-500 rounded-md transition duration-200 shrink-0 cursor-pointer"
        />
        <span className="text-base sm:text-lg font-medium truncate max-w-[150px] sm:max-w-xs">{habit.title}</span>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sky-600 dark:text-sky-400 font-semibold flex items-center gap-1 text-sm sm:text-base">
          🔥 {habit.currentStreak}
        </span>
        <button
          onClick={() => onEdit(habit)}
          className="p-1.5 text-slate-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
          title="Edit Habit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default HabitCard;