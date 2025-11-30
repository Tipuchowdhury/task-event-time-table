"use client";

import { useRef, useEffect, useState } from "react";
import { TimeColumn } from "./TimeColumn";
import { getOccupiedSlotsFromEvents } from "@/lib/time";
import { VenueColumn } from "./VenueColumn";
import type { Event } from "@/types/event";

interface CalendarGridProps {
  selectedDate: string;
  events: Event[];
  onEditEvent?: (event: Event) => void;
}

export function CalendarGrid({
  selectedDate,
  events,
  onEditEvent,
}: CalendarGridProps) {
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const timeColumnRef = useRef<HTMLDivElement>(null);
  const [venuesForDate, setVenuesForDate] = useState<string[]>([]);
  const [occupiedSlots, setOccupiedSlots] = useState<number[]>([]);

  const eventsForDate = selectedDate
    ? events.filter((e) => e.date === selectedDate)
    : [];

  useEffect(() => {
    const venuesOnSelectedDate = eventsForDate.map((e) => e.venue);
    const uniqueVenues = [...new Set(venuesOnSelectedDate)];
    setVenuesForDate(uniqueVenues);

    const slots = getOccupiedSlotsFromEvents(eventsForDate);
    setOccupiedSlots(slots);
  }, [events, selectedDate]);

  const handleMainScroll = () => {
    if (mainScrollRef.current && timeColumnRef.current) {
      timeColumnRef.current.scrollTop = mainScrollRef.current.scrollTop;
    }
  };

  // console.debug(occupiedSlots);

  return (
    <div className="flex h-full overflow-hidden">
      <div
        ref={timeColumnRef}
        className="w-20 shrink-0 border-r border-gray-200 overflow-y-auto overflow-x-hidden bg-white"
      >
        <TimeColumn occupiedSlots={occupiedSlots} />
      </div>

      <div
        ref={mainScrollRef}
        onScroll={handleMainScroll}
        className="flex-1 overflow-auto"
      >
        <div className="flex min-w-min">
          {venuesForDate.length === 0 ? (
            <div className="p-6 text-sm text-gray-600">
              No events for this date
            </div>
          ) : (
            venuesForDate.map((venue) => (
              <VenueColumn
                key={venue}
                venue={venue}
                selectedDate={selectedDate}
                events={eventsForDate.filter((e) => e.venue === venue)}
                onEditEvent={onEditEvent}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
