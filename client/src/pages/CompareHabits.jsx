import React, { useState } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { calculateMetrics } from '../utils/metrics';

function CompareHabits() {
    const { habits } = useOutletContext();
    const [selectedIds, setSelectedIds] = useState([]);

    const toggleSelection = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const selectedHabits = habits.filter(h => selectedIds.includes(h.id));

    // Prepare data for comparison
    const comparisonData = selectedHabits.map(habit => {
        const metrics = calculateMetrics(habit);
        return {
            ...habit,
            ...metrics
        };
    });

    return (
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 min-h-[80vh] flex flex-col pt-20 sm:pt-6 relative">

            {/* Header with Back Button */}
            <div className="flex items-center gap-4 mb-8">
                <Link to="/" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition lg:hidden absolute top-6 left-6 z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                </Link>
                <h1 className="text-3xl font-bold text-sky-600 dark:text-sky-300">Compare Habits</h1>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">

                {/* Selection Sidebar */}
                <div className="w-full lg:w-1/4 lg:border-r border-slate-200 dark:border-slate-800 lg:pr-6 overflow-y-auto custom-scrollbar max-h-[300px] lg:max-h-none">
                    <h2 className="text-xl font-semibold mb-4 text-slate-700 dark:text-slate-300">Select Habits</h2>
                    {habits.length === 0 ? (
                        <p className="text-slate-500">No habits to compare.</p>
                    ) : (
                        <div className="space-y-3">
                            {habits.map(habit => (
                                <label key={habit.id} className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${selectedIds.includes(habit.id)
                                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/20'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700'
                                    }`}>
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(habit.id)}
                                        onChange={() => toggleSelection(habit.id)}
                                        className="w-5 h-5 accent-sky-500 rounded mr-3"
                                    />
                                    <span className="font-medium truncate">{habit.title}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Comparison Grid */}
                <div className="w-full lg:w-3/4 flex-1 overflow-x-auto min-h-0">
                    {selectedIds.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 min-h-[300px]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                            </svg>
                            <p className="text-lg">Select habits to compare metrics.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-fr">
                            {comparisonData.map(data => (
                                <div key={data.id} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex flex-col space-y-4 hover:shadow-lg transition-shadow duration-300">
                                    <div className="pb-3 border-b border-slate-200 dark:border-slate-700">
                                        <h3 className="text-xl font-bold text-sky-600 dark:text-sky-300 truncate" title={data.title}>
                                            {data.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 capitalize mt-1">
                                            {data.freq.mode} {data.freq.mode !== 'Daily' && `(${data.freq.days.length} days/wk)`}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 flex-1">
                                        <div className="bg-white dark:bg-slate-900/50 p-3 rounded-xl">
                                            <p className="text-xs text-slate-500 uppercase font-semibold">Current Streak</p>
                                            <p className="text-2xl font-bold mt-1">🔥 {data.currentStreak}</p>
                                        </div>
                                        <div className="bg-white dark:bg-slate-900/50 p-3 rounded-xl">
                                            <p className="text-xs text-slate-500 uppercase font-semibold">Completion Rate</p>
                                            <p className={`text-2xl font-bold mt-1 ${data.completionRate >= 80 ? 'text-green-500' : data.completionRate >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                                {data.completionRate}%
                                            </p>
                                        </div>
                                        <div className="bg-white dark:bg-slate-900/50 p-3 rounded-xl">
                                            <p className="text-xs text-slate-500 uppercase font-semibold">Consistency (30d)</p>
                                            <p className="text-2xl font-bold mt-1 text-sky-500">{data.consistency}%</p>
                                        </div>
                                        <div className="bg-white dark:bg-slate-900/50 p-3 rounded-xl">
                                            <p className="text-xs text-slate-500 uppercase font-semibold">Total Completed</p>
                                            <p className="text-2xl font-bold mt-1">✅ {data.totalCompleted}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CompareHabits;
