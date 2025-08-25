import React from "react";

export default function NameDobForm({ partner, setPartner, label }) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 p-3 md:p-4 mb-3">
      <h2 className="font-semibold mb-2">{label}</h2>
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Name"
          value={partner.name}
          onChange={(e) => setPartner({ ...partner, name: e.target.value })}
          className="flex-1 min-w-[140px] px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
        />
        <input
          type="type"
          value={partner.dob}
          onChange={(e) => setPartner({ ...partner, dob: e.target.value })}
          className="w-[160px] px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
        />
      </div>
    </div>
  );
}
