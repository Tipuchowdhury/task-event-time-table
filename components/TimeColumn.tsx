"use client";
import { TIME_SLOT_COUNT, TIME_SLOT_HEIGHT } from "@/lib/time";

interface TimeColumnProps {
  occupiedSlots?: number[];
}
export function TimeColumn({ occupiedSlots = [] }: TimeColumnProps) {
  const timeSlots = Array.from({ length: TIME_SLOT_COUNT }, (_, i) => {
    const minutes = i * 15;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  });

  return (
    <div className="pt-0">
      <div
        style={{ height: `${TIME_SLOT_HEIGHT + 12}px` }}
        className="border-b border-gray-100"
      />

      {timeSlots.map((time, i) => {
        const isOccupied = occupiedSlots.includes(i);
        return (
          <div
            key={time}
            style={{ height: `${TIME_SLOT_HEIGHT}px` }}
            className={`flex items-start justify-center text-xs font-medium border-b border-gray-100 pt-1 ${
              isOccupied ? "bg-blue-50 text-blue-600" : "text-gray-500"
            }`}
          >
            {time}
          </div>
        );
      })}
    </div>
  );
}
