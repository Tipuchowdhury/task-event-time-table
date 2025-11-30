"use client";

import type { Event } from "@/types/event";
import { minutesToTopPosition, TIME_SLOT_HEIGHT } from "@/lib/time";

interface EventCardProps {
  event: Event;
  width: number;
  timeSlotHeight?: number;
  onEdit?: (event: Event) => void;
}
export function EventCard({
  event,
  width,
  timeSlotHeight,
  onEdit,
}: EventCardProps) {
  const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const startMinutes = timeToMinutes(event.startTime);
  const endMinutes = timeToMinutes(event.endTime);
  const durationMinutes = endMinutes - startMinutes;

  const slotHeight = timeSlotHeight ?? TIME_SLOT_HEIGHT;
  const topPosition = minutesToTopPosition(startMinutes);
  const height = minutesToTopPosition(durationMinutes);
  const minHeight = Math.max(height, slotHeight * 0.5);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onEdit?.(event)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onEdit?.(event);
      }}
      className="absolute bg-blue-500 text-white text-xs p-1 rounded border border-blue-600 overflow-hidden cursor-pointer"
      style={{
        left: 0,
        top: `${topPosition}px`,
        height: `${minHeight}px`,
        width: `${width}px`,
      }}
    >
      <div className="truncate font-semibold">{event.title}</div>
      <div className="truncate text-xs opacity-90">
        {event.startTime} - {event.endTime}
      </div>
    </div>
  );
}
