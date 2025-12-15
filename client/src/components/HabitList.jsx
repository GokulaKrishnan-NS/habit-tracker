import React, { useState } from "react";
import { markHabitComplete } from "../utils/utils";
import HabitCard from "./HabitCard";
import EditHabitModal from "./EditHabitModal";
import { toast } from "react-toastify";

function HabitList({ habits, setHabits }) {
  const [editingHabit, setEditingHabit] = useState(null);

  const handleCheckbox = (habitId) => {
    const today = new Date();
    const updatedHabits = markHabitComplete(habits, habitId, today);
    setHabits(updatedHabits);
  }

  const handleEditClick = (habit) => {
    setEditingHabit(habit);
  };

  const handleUpdateHabit = (updatedData) => {
    setHabits(prevHabits => prevHabits.map(h => {
      if (h.id === editingHabit.id) {
        return {
          ...h,
          title: updatedData.title,
          freq: {
            ...h.freq,
            ...updatedData.freq,
            n: updatedData.freq.days.length
          }
        };
      }
      return h;
    }));

    setEditingHabit(null);
    toast.success("Habit updated successfully!");
  };

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl p-3 sm:p-5 shadow-xl border border-slate-200 dark:border-slate-800 h-full flex flex-col min-h-0 transition-colors duration-200 relative">
      <h2 className="text-lg sm:text-xl font-semibold text-sky-600 dark:text-sky-300 mb-3 sm:mb-4 shrink-0">Your Habits</h2>
      {habits.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">No habits yet. Go add some 🚀</p>) :
        (
          <ul className="space-y-2 sm:space-y-3 overflow-y-auto pr-1 sm:pr-2 flex-1 min-h-0 custom-scrollbar">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={handleCheckbox}
                onEdit={handleEditClick}
              />
            ))}
          </ul>
        )}

      {editingHabit && (
        <EditHabitModal
          habit={editingHabit}
          onClose={() => setEditingHabit(null)}
          onUpdate={handleUpdateHabit}
        />
      )}
    </div>
  );
}

export default HabitList;
