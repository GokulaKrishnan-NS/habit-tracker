import React from 'react';

const Input = ({ label, value, onChange, placeholder, type = "text", className = "", error }) => {
    return (
        <div className={className}>
            {label && (
                <label className="block text-lg sm:text-xl font-semibold text-sky-600 dark:text-sky-200 mb-2 text-left tracking-wide">
                    {label}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white border-2 focus:outline-none focus:ring-2 transition text-left shadow-sm dark:shadow-md placeholder-slate-400 dark:placeholder-slate-500
                    ${error
                        ? 'border-red-500 focus:ring-red-400'
                        : 'border-slate-300 dark:border-sky-700 focus:ring-sky-500'
                    }`}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500 font-medium animate-pulse">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
