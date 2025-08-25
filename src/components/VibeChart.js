import React from "react";

/** Decorative Circular Vibe Chart */
export default function VibeChart({ partner1, partner2, vibeLabels }) {
  const radius = 40;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const CircleChart = ({ percent, color }) => {
    const strokeDashoffset =
      circumference - (percent / 100) * circumference;
    return (
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#eee"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          style={{ transition: "stroke-dashoffset 1s ease-out" }}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          fontSize="14"
          fontWeight="bold"
          fill={color}
        >
          {percent}%
        </text>
      </svg>
    );
  };

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 p-5 bg-white shadow-md">
      <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
        🌟 Vibe Chart
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-6">
        {vibeLabels.map((label, i) => (
          <div
            key={label}
            className="flex flex-col items-center p-3 rounded-xl border border-gray-100 shadow-sm"
          >
            <div className="flex gap-5">
              <CircleChart percent={partner1.vibes[i]} color="#EC4899" />
              <CircleChart percent={partner2.vibes[i]} color="#6366F1" />
            </div>
            <div className="mt-3 text-sm font-medium">{label}</div>
            <div className="text-xs text-gray-500">
              P1 vs P2
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
