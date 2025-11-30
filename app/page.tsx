"use client";

import { EventCalendar } from "@/components/EventCalendar";

export default function Home() {
  return (
    <main className="w-full h-screen bg-background">
      <h1 className="text-3xl font-bold py-8 text-center">Event Time Table</h1>
      <EventCalendar />
    </main>
  );
}
