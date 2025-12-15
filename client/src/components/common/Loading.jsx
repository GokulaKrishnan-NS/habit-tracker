import React from 'react';

const Loading = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-sky-600 dark:text-sky-400">
            <div className="w-16 h-16 border-4 border-sky-200 border-t-sky-600 rounded-full animate-spin dark:border-sky-900 dark:border-t-sky-400"></div>
            <p className="mt-4 text-xl font-semibold animate-pulse">Loading...</p>
        </div>
    );
};

export default Loading;
