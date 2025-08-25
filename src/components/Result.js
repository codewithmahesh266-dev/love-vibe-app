import React from "react";

export default function Result({ result, onCalculate }) {
  return (
    <div className="mt-6 text-center">
      <button
        onClick={onCalculate}
        className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
      >
        Calculate Vibes
      </button>
      {result !== null && (
        <p className="text-xl font-bold mt-3">
          Compatibility Score: {result}%
        </p>
      )}
    </div>
  );
}
