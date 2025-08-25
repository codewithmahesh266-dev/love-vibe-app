import React from "react";

export default function VibeRow({ label, value1, value2, onChange1, onChange2 }) {
  return (
     <div className="flex flex-col md:flex-row items-center justify-between mb-3 p-3 md:p-4 bg-white dark:bg-gray-700 shadow rounded-xl transition-all duration-500">
      <p className="w-full md:w-1/6 font-semibold">{label}</p>
      
      <input
        type="range"
        min="0"
        max="100"
        value={value1}
        onChange={(e) => onChange1(Number(e.target.value))}
        className="w-full md:w-2/5 h-2 bg-pink-200 rounded-lg accent-pink-500 mb-2 md:mb-0"
      />
      <input
        type="range"
        min="0"
        max="100"
        value={value2}
        onChange={(e) => onChange2(Number(e.target.value))}
        className="w-full md:w-2/5 h-2 bg-purple-200 rounded-lg accent-purple-500"
      />
    </div>
  );
}