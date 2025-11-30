import type { Event } from "@/types/event";

export const TIME_SLOT_COUNT = 96;
export const TIME_SLOT_HEIGHT = 48;
export const SLOT_MINUTES = 15;

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function timeToSlotIndex(time: string): number {
  return Math.floor(timeToMinutes(time) / SLOT_MINUTES);
}

export function getEventOccupiedSlots(event: Event): number[] {
  const start = timeToSlotIndex(event.startTime);
  const end = Math.ceil(timeToMinutes(event.endTime) / SLOT_MINUTES);
  // ensure we clip to the valid range
  const slots = [] as number[];
  for (let i = start; i < end; i++) {
    slots.push(i);
  }
  return slots;
}

export function getOccupiedSlotsFromEvents(events: Event[]): number[] {
  const set = new Set<number>();
  events.forEach((e) => getEventOccupiedSlots(e).forEach((s) => set.add(s)));
  return Array.from(set).sort((a, b) => a - b);
}

export function minutesToTopPosition(minutes: number): number {
  return (minutes / SLOT_MINUTES) * TIME_SLOT_HEIGHT;
}
