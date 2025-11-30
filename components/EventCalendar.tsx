"use client";

import { useEffect, useState, useRef } from "react";
import { TabBar } from "./TabBar";
import { CalendarGrid } from "./CalendarGrid";
import { EventEditModal } from "./EventEditModal";
import type { Event } from "@/types/event";
import { loadEventsFromJSON } from "@/lib/eventLoader";

export function EventCalendar() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const calendarGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const loadedEvents = await loadEventsFromJSON();
        // merge in any client-side edits from localStorage
        const editsStr =
          typeof window !== "undefined"
            ? localStorage.getItem("eventEdits_v1")
            : null;
        let merged = loadedEvents;
        if (editsStr) {
          try {
            const edits = JSON.parse(editsStr) as Record<
              string,
              Partial<Event>
            >;
            merged = loadedEvents.map((ev) => ({
              ...ev,
              ...(edits[ev.id] ?? {}),
            }));
          } catch (err) {
            console.error("Failed parsing event edits", err);
          }
        }
        setEvents(merged);
        const today = new Date().toISOString().split("T")[0];
        const hasEventsForToday = merged.some((e) => e.date === today);
        if (hasEventsForToday) {
          setSelectedDate(today);
        } else if (loadedEvents.length > 0) {
          setSelectedDate(loadedEvents[0].date);
        } else {
          setSelectedDate(today);
        }
      } catch (error) {
        console.error("Failed to load events:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const openEditModal = (event: Event) => {
    setEditingEvent(event);
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setEditingEvent(null);
    setIsEditOpen(false);
  };

  const saveEventEdit = async (updatedEvent: Event) => {
    // update local state
    const newEvents = events.map((e) =>
      e.id === updatedEvent.id ? updatedEvent : e
    );
    setEvents(newEvents);

    // save to localStorage
    try {
      const editsStr = localStorage.getItem("eventEdits_v1");
      const edits = editsStr ? JSON.parse(editsStr) : {};
      edits[updatedEvent.id] = updatedEvent; // store full updated event for merge
      localStorage.setItem("eventEdits_v1", JSON.stringify(edits));
    } catch (err) {
      console.error("Failed to persist edit to localStorage", err);
    }

    // attempt to persist to server (optional)
    try {
      const resp = await fetch("/api/save-events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ events: newEvents }),
      });
      if (!resp.ok) {
        console.warn("Failed to persist events on server");
      }
    } catch (err) {
      console.error("Failed to call save-events API", err);
    }
    closeEditModal();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white w-4xl mx-auto border border-gray-200 rounded-lg shadow-sm">
      <TabBar selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <div ref={calendarGridRef} className="flex-1 overflow-hidden">
        <CalendarGrid
          selectedDate={selectedDate}
          events={events}
          onEditEvent={openEditModal}
        />
      </div>
      <EventEditModal
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        event={editingEvent}
        onSave={saveEventEdit}
      />
    </div>
  );
}
