import type { Event } from "../types/event";

export async function loadEventsFromJSON(): Promise<Event[]> {
  try {
    console.log("[v0] Fetching events from /events.json");
    const response = await fetch("/events.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("[v0] Successfully loaded", data.length, "events");
    return data;
  } catch (error) {
    console.error("[v0] Error loading events:", error);
    return [];
  }
}
