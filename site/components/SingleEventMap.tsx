"use client";
import dynamic from "next/dynamic";
import type { RunEvent } from "@/lib/types";

const EventMap = dynamic(() => import("./EventMap"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-forest-2" /> });

export function SingleEventMap({ event }: { event: RunEvent }) {
  return <EventMap events={[event]} activeId={event.id} />;
}
