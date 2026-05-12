"use client";


import { categories } from "@/lib/data";

interface Props {
  selected: string;
  onChange: (category: string) => void;
}

export default function CategoryBar({ selected, onChange }: Props) {
  return (
    <div className="border-b border-gray-200 bg-white sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-6 overflow-x-auto py-4 scrollbar-hide no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`flex flex-col items-center gap-1 min-w-fit pb-1 border-b-2 transition-all ${
                selected === cat.id
                  ? "border-gray-800 text-gray-800"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
