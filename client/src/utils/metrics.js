export const calculateMetrics = (habit) => {
    const today = new Date();
    const startDate = new Date(habit.freq.startDate);
    const progress = habit.progress || [];

    // 1. Completion Rate (All time)
    let totalScheduled = 0;
    let matches = 0;

    // Iterate from start date to yesterday (or today)
    // Let's include today in opportunity only if it's passed? Or just up to today.
    const tempDate = new Date(startDate);

    const oneDay = 24 * 60 * 60 * 1000;
    // Safety check for future start dates
    if (startDate > today) {
        return { completionRate: 0, consistency: 0 };
    }

    while (tempDate <= today) {
        const dayOfWeek = tempDate.getDay();
        const dateStr = tempDate.toISOString().split('T')[0];

        let isScheduled = false;
        if (habit.freq.mode === "Daily" || habit.freq.mode === "daily") {
            isScheduled = true;
        } else if (habit.freq.mode === "Weekly" || habit.freq.mode === "weekly") {
            // If weekly, we can roughly say 7 days = 1 opportunity? 
            // Or if specific day selected. 
            // The current app implementation maps "Weekly" to specific days just like Custom if days array is populated.
            // If it's just "Weekly" meaning "Once a week any day", that's harder.
            // But AddHabit forces 1 day selection for Weekly. So we treat it like Custom.
            if (habit.freq.days && habit.freq.days.includes(dayOfWeek)) {
                isScheduled = true;
            }
        } else if (habit.freq.days && habit.freq.days.includes(dayOfWeek)) { // Custom
            isScheduled = true;
        }

        if (isScheduled) {
            totalScheduled++;
            if (progress.includes(dateStr)) {
                matches++;
            }
        }

        tempDate.setTime(tempDate.getTime() + oneDay);
    }

    const completionRate = totalScheduled === 0 ? 0 : Math.round((matches / totalScheduled) * 100);


    // 2. Consistency (Last 30 Days)
    let last30Scheduled = 0;
    let last30Matches = 0;
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

    // We can just iterate similarly or filter. 
    // Let's iterate again for last 30 days specifically to be accurate with schedule.
    const checkDate = new Date(thirtyDaysAgo < startDate ? startDate : thirtyDaysAgo);

    while (checkDate <= today) {
        const dayOfWeek = checkDate.getDay();
        const dateStr = checkDate.toISOString().split('T')[0];

        let isScheduled = false;
        if (habit.freq.mode === "Daily" || habit.freq.mode === "daily") isScheduled = true;
        else if ((habit.freq.mode === "Weekly" || habit.freq.mode === "weekly") && habit.freq.days?.includes(dayOfWeek)) isScheduled = true;
        else if (habit.freq.mode === "Custom" && habit.freq.days?.includes(dayOfWeek)) isScheduled = true;

        if (isScheduled) {
            last30Scheduled++;
            if (progress.includes(dateStr)) {
                last30Matches++;
            }
        }
        checkDate.setTime(checkDate.getTime() + oneDay);
    }

    const consistency = last30Scheduled === 0 ? 0 : Math.round((last30Matches / last30Scheduled) * 100);

    return {
        completionRate,
        consistency,
        totalScheduled,
        totalCompleted: matches
    };
};
