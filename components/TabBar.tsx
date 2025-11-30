"use client";
import { useEffect, useState } from "react";

interface TabBarProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export function TabBar({ selectedDate, onDateChange }: TabBarProps) {
  const [dates, setDates] = useState<
    Array<{ date: string; day: string; dateNum: string }>
  >([]);

  useEffect(() => {
    const toLocalDate = (isoDate?: string) => {
      if (!isoDate) return new Date();
      const [year, month, day] = isoDate.split("-").map(Number);
      return new Date(year, month - 1, day);
    };

    const today = toLocalDate(selectedDate);
    const currentDay = today.getDay();
    const monday = new Date(today);

    const diff = currentDay === 0 ? -6 : 1 - currentDay;
    monday.setDate(today.getDate() + diff);

    const week = [];
    const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      const dateStr = `${y}-${m}-${d}`;

      week.push({
        date: dateStr,
        day: dayNames[i],
        dateNum: date.getDate().toString(),
      });
    }
    setDates(week);
  }, [selectedDate]);

  return (
    <div className="border-b border-gray-200 bg-white overflow-x-auto">
      <div className="flex min-w-min">
        {dates.map((item) => (
          <button
            key={item.date}
            onClick={() => onDateChange(item.date)}
            className={`flex flex-col items-center justify-center px-6 py-4 min-w-fit border-b-2 transition-colors ${
              selectedDate === item.date
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            <span className="text-xs font-medium">{item.day}</span>
            <span className="text-xs font-bold">Date:{item.date}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
