import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useOutletContext } from "react-router-dom";
import HabitForm from '../components/HabitForm';

export default function AddHabit() {
  const { setHabits } = useOutletContext();
  const navigate = useNavigate();

  const handleAddHabit = (habitData) => {
    const newHabit = {
      id: Date.now(), // unique id
      title: habitData.title,
      highestStreak: 0,
      currentStreak: 0,
      freq: {
        mode: habitData.freq.mode,
        days: habitData.freq.days,
        n: habitData.freq.days.length,
        startDate: habitData.freq.startDate,
      },
      progress: [],
      lastCompleted: null,
    };

    setHabits((prev) => [...prev, newHabit]);

    toast.success("Habit saved successfully!", {
      position: "top-right",
      autoClose: 2000,
    });

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-4 sm:p-6 transition-colors duration-200">
      <div className="max-w-6xl mx-auto bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl dark:shadow-2xl border border-slate-200 dark:border-sky-800 transition-colors duration-200">
        <h1 className="text-5xl sm:text-5xl font-extrabold text-sky-300 mb-6 text-center tracking-tight">Add New Habit</h1>

        <HabitForm
          onSubmit={handleAddHabit}
          onCancel={() => navigate("/")}
          submitLabel="Save"
        />
      </div>
    </div>
  );
}

