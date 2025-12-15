import React from 'react'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { useEffect, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '../common/Loading';

function Layout({ markHabitComplete }) {
  const [habits, setHabits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    const fetchHabits = async () => {
      // Fake delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const stored = localStorage.getItem("habits");
      let parsedHabits = stored ? JSON.parse(stored) : [];

      // Apply streak reset logic to fetched data
      parsedHabits = resetStreakIfMissed(parsedHabits);

      setHabits(parsedHabits);
      setIsLoading(false);
    };

    fetchHabits();
  }, []);

  useEffect(() => {
    // Only save if we are not loading to avoid overwriting with empty array on init (though initialization is safe, better explicit)
    if (!isLoading) {
      localStorage.setItem("habits", JSON.stringify(habits));
    }
  }, [habits, isLoading]);

  const resetStreakIfMissed = (currentHabits) => {
    const today = new Date(); // keeping local time for simplicity as requested, though "today" logic can be complex

    // We need to clone to avoid mutation during the check if we were using state directly, 
    // but here we are processing the array before setting state.
    const updatedHabits = currentHabits.map(habit => {
      const newHabit = { ...habit };
      if (!newHabit.lastCompleted) return newHabit;

      const lastDate = new Date(newHabit.lastCompleted);

      // Daily habit
      if (newHabit.freq.mode === "Daily" || newHabit.freq.mode === "daily") {
        const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) newHabit.currentStreak = 0;
      }

      // Weekly habit
      else if (newHabit.freq.mode === "Weekly" || newHabit.freq.mode === "weekly") {
        const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays > 7) newHabit.currentStreak = 0;
      }

      // Custom habit
      else if (newHabit.freq.mode === "Custom" || newHabit.freq.mode === "custom") {
        const scheduledDays = newHabit.freq.days;
        let tempDate = new Date(lastDate);

        // Check days between last completion and today
        while (tempDate < today) {
          tempDate.setDate(tempDate.getDate() + 1);
          // simple check: if tempDate >= today, break. (actually loop condition handles it)
          if (tempDate >= today) break;

          const day = tempDate.getDay();
          const tempStr = tempDate.toISOString().split("T")[0];

          // If it was a scheduled day and we didn't do it (not in progress), streak broken
          if (scheduledDays.includes(day) && !newHabit.progress.includes(tempStr)) {
            newHabit.currentStreak = 0;
            break;
          }
        }
      }
      return newHabit;
    });
    return updatedHabits;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-200">
      <main className="p-6">
        <ToastContainer position="top-right" autoClose={2000} />
        {isLoading ? (
          <Loading />
        ) : (
          <Outlet context={{ habits, setHabits, markHabitComplete }} />
        )}
      </main>
    </div>
  )
}

export default Layout
