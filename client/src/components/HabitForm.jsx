import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Input from './common/Input';

function HabitForm({ initialData = null, onSubmit, onCancel, submitLabel = "Save" }) {
  const [habitName, setHabitName] = useState(initialData?.title || "");
  const [startDate, setStartDate] = useState(initialData?.freq?.startDate || new Date().toISOString().split("T")[0]);
  const [frequency, setFrequency] = useState(initialData?.freq?.mode || "Daily");
  const [selectedDays, setSelectedDays] = useState(initialData?.freq?.days || []);

  const [errors, setErrors] = useState({});

  // Update state when initialData changes (for modal reopening)
  useEffect(() => {
    if (initialData) {
      setHabitName(initialData.title);
      setStartDate(initialData.freq.startDate);
      setFrequency(initialData.freq.mode);
      setSelectedDays(initialData.freq.days || []);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!habitName.trim()) {
      newErrors.habitName = "Habit Name is required";
    }

    if (!startDate) {
      newErrors.startDate = "Start Date is required";
    }

    if (frequency === "Weekly" || frequency === "Custom") {
      if (selectedDays.length === 0) {
        newErrors.days = "Please select at least one day";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Helpers from AddHabit ---
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const [selectedYear, selectedMonth] = startDate.split("-").map(Number); // Expects YYYY-MM-DD

  const toLocalDate = (yyyyMmDd) => {
    if (!yyyyMmDd) return new Date();
    const [y, m, d] = yyyyMmDd.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const sameYMD = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const atMidnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysBetween = (a, b) =>
    Math.round((atMidnight(a) - atMidnight(b)) / 86400000);

  // --- Use local-parsed start & today ---
  const start = toLocalDate(startDate);
  const today = new Date();

  // Generate heatmap data for preview
  const daysInMonth = Array.from(
    { length: getDaysInMonth(selectedYear, selectedMonth - 1) },
    (_, i) => {
      const date = new Date(selectedYear, selectedMonth - 1, i + 1);
      const diff = daysBetween(date, start);

      const isStartDate = sameYMD(date, start);
      const isToday = sameYMD(date, today);
      const isBeforeStart = diff < 0;
      const isAfterStart = diff > 0;

      const isHabitDay =
        diff >= 0 &&
        (
          frequency === "Daily" ||
          (frequency === "Weekly" && selectedDays.includes(date.getDay())) ||
          (frequency === "Custom" && selectedDays.includes(date.getDay()))
        );

      return {
        day: i + 1,
        isStartDate,
        isBeforeStart,
        isAfterStart,
        isToday,
        isHabitDay,
      };
    }
  );

  const getDayClass = (day) => {
    if (day.isBeforeStart) {
      return "bg-transparent border-gray-600";
    }

    if (day.isStartDate) {
      return `bg-sky-500 bg-opacity-90 text-white font-bold border-sky-700 shadow-lg scale-105`;
    }

    if (day.isToday && day.isHabitDay) {
      return "bg-sky-200/30 border-sky-700 animate-pulse";
    }

    if (day.isAfterStart && day.isHabitDay) {
      return "bg-sky-300/30 border-sky-700 animate-pulse-slow hover:bg-sky-400/70 hover:scale-105 cursor-pointer";
    }

    if (day.isAfterStart) {
      return "bg-transparent border-sky-700 w-6 h-6 sm:w-8 sm:h-8";
    }

    return "bg-transparent border-gray-600";
  };

  const handleDayToggle = (dayIndex) => {
    if (frequency === "Weekly") {
      setSelectedDays([dayIndex]);
    } else {
      setSelectedDays((prev) =>
        prev.includes(dayIndex) ? prev.filter((d) => d !== dayIndex) : [...prev, dayIndex]
      );
    }
    // Clear days error when user selects a day
    if (errors.days) {
      setErrors(prev => ({ ...prev, days: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    // Prepare data object
    const habitData = {
      title: habitName,
      freq: {
        mode: frequency,
        days: selectedDays,
        startDate,
      },
    };
    onSubmit(habitData);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-10">
      {/* Left side form */}
      <div className="w-full sm:w-1/2 space-y-6">
        <Input
          label="Habit Name"
          value={habitName}
          onChange={(e) => {
            setHabitName(e.target.value);
            if (errors.habitName) setErrors(prev => ({ ...prev, habitName: null }));
          }}
          placeholder="Morning Run"
          error={errors.habitName}
        />
        <Input
          label="Start Date"
          type="date"
          value={startDate}
          onChange={(e) => {
            setStartDate(e.target.value);
            if (errors.startDate) setErrors(prev => ({ ...prev, startDate: null }));
          }}
          error={errors.startDate}
        />
        <div>
          <label className="block text-lg sm:text-xl font-semibold text-sky-600 dark:text-sky-200 mb-2 text-left tracking-wide">Frequency</label>
          <select
            value={frequency}
            onChange={(e) => {
              setFrequency(e.target.value);
              setSelectedDays([]);
              if (errors.days) setErrors(prev => ({ ...prev, days: null }));
            }}
            className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white border-2 border-slate-300 dark:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 transition text-left shadow-sm dark:shadow-md"
          >
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Custom">Custom</option>
          </select>
        </div>
        {(frequency === "Weekly" || frequency === "Custom") && (
          <div>
            <label className="block text-lg sm:text-xl font-semibold text-sky-600 dark:text-sky-200 mb-2 text-left tracking-wide">
              {frequency === "Weekly" ? "Select Day" : "Select Days"}
            </label>
            <div className="flex flex-wrap gap-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) => (
                <button
                  key={index}
                  type="button" // Prevent form submit
                  onClick={() => handleDayToggle(index)}
                  className={`px-3 py-1 rounded-lg border-2 ${selectedDays.includes(index) ? "bg-sky-500 text-white border-sky-600 dark:border-sky-700" : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-white border-slate-300 dark:border-sky-700"} transition`}
                >
                  {day}
                </button>
              ))}
            </div>
            {errors.days && (
              <p className="mt-1 text-sm text-red-500 font-medium animate-pulse">{errors.days}</p>
            )}
          </div>
        )}

        <div className="flex justify-start gap-4 mt-8">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 rounded-xl bg-slate-300 dark:bg-gray-600 text-slate-800 dark:text-white text-base sm:text-lg font-semibold hover:bg-slate-400 dark:hover:bg-gray-700 transition-colors duration-200 shadow-md tracking-wide"
            >
              Cancel
            </button>
          )}
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-sky-500 text-white text-base sm:text-lg font-semibold hover:bg-sky-600 transition-colors duration-200 shadow-md tracking-wide"
          >
            {submitLabel}
          </button>
        </div>
      </div>

      {/* Right side heatmap */}
      <div className="w-full sm:w-1/2 space-y-4">
        <h2 className="text-3xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-300 mb-6 text-center tracking-tight">
          {initialData ? "Updated Schedule" : "Your Journey"}
        </h2>
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-sm sm:text-base">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-sky-600 dark:text-sky-200 font-medium tracking-wide">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-sm sm:text-base">
          {daysInMonth.map((day) => (
            <div
              key={day.day}
              className={`w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border-2 transition-all duration-200 ${getDayClass(day)}`}
            >
              <span className={`text-sm sm:text-base font-semibold ${day.isStartDate || day.isHabitDay ? 'text-white' : 'text-slate-700 dark:text-white'}`}>{day.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HabitForm;