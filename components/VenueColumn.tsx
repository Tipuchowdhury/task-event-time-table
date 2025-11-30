"use client";

import type { Event } from "@/types/event";
import { EventCard } from "./EventCard";
import { TIME_SLOT_COUNT, TIME_SLOT_HEIGHT } from "@/lib/time";

interface VenueColumnProps {
  venue: string;
  selectedDate: string;
  events: Event[];
  onEditEvent?: (event: Event) => void;
}

const VENUE_WIDTH = 240;
const CARD_WIDTH = VENUE_WIDTH;

export function VenueColumn({
  venue,
  selectedDate,
  events,
  onEditEvent,
}: VenueColumnProps) {
  const timeSlots = Array.from({ length: TIME_SLOT_COUNT }, (_, i) => i);

  return (
    <div
      className="flex flex-col shrink-0 border-r border-gray-200"
      style={{ width: `${VENUE_WIDTH}px` }}
    >
      <div className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200 p-3 text-sm text-center">
        <div className="font-semibold">{venue}</div>
        <div className="text-xs text-gray-500">{selectedDate}</div>
      </div>

      <div className="relative flex-1 bg-white">
        {timeSlots.map((slot) => (
          <div
            key={slot}
            className="absolute w-full border-b border-gray-100"
            style={{
              height: `${TIME_SLOT_HEIGHT}px`,
              top: `${slot * TIME_SLOT_HEIGHT}px`,
            }}
          />
        ))}

        <div className="absolute inset-0">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              width={CARD_WIDTH}
              timeSlotHeight={TIME_SLOT_HEIGHT}
              onEdit={() => onEditEvent?.(event)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
