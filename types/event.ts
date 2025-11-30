/**
 * Event Type Definition
 *
 * Represents a calendar event with:
 * - id: Unique identifier
 * - title: Event name/title
 * - date: ISO format date (YYYY-MM-DD)
 * - startTime: HH:MM format
 * - endTime: HH:MM format
 * - venue: Location/room name
 */
export interface Event {
  id: string
  title: string
  date: string
  startTime: string
  endTime: string
  venue: string
}
