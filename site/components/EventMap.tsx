"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { RunEvent } from "@/lib/types";
import { parseRoute } from "@/lib/geo";

/** Carte Leaflet (fond CARTO sombre) avec départs et tracés des sorties. */
export default function EventMap({ events, activeId, onSelect, className = "", interactive = true }: {
  events: RunEvent[]; activeId?: string | null; onSelect?: (id: string) => void; className?: string; interactive?: boolean;
}) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const layersRef = useRef<Record<string, { line: import("leaflet").Polyline; marker: import("leaflet").Marker }>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current || mapRef.current) return;
      const map = L.map(el.current, { scrollWheelZoom: false, zoomControl: interactive, dragging: interactive, attributionControl: true });
      mapRef.current = map;
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);
      const bounds = L.latLngBounds([]);
      events.forEach((e, i) => {
        const pts = parseRoute(e.route);
        const line = L.polyline(pts.length ? pts : [[e.lat, e.lng]], { color: "#C5F82A", weight: 3, opacity: 0.55, lineJoin: "round" }).addTo(map);
        const icon = L.divIcon({
          className: "",
          html: `<div style="display:grid;place-items:center;width:34px;height:34px;background:#C5F82A;color:#151515;font:700 12px/1 ui-monospace,monospace;box-shadow:0 0 0 6px rgba(197,248,42,.18)">${String(i + 1).padStart(2, "0")}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });
        const marker = L.marker([e.lat, e.lng], { icon, title: e.title }).addTo(map);
        marker.bindPopup(`<strong style="font-size:14px">${e.title}</strong><br/><span style="opacity:.7">${e.meetingPoint}</span><br/><a href="/evenements/${e.slug}" style="color:#C5F82A">Voir la sortie →</a>`);
        marker.on("click", () => onSelect?.(e.id));
        layersRef.current[e.id] = { line, marker };
        bounds.extend([e.lat, e.lng]);
        pts.forEach((p) => bounds.extend(p));
      });
      if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40] });
      else map.setView([43.6047, 1.4442], 12);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events.map((e) => e.id).join()]);

  useEffect(() => {
    const map = mapRef.current;
    Object.entries(layersRef.current).forEach(([id, { line }]) => {
      line.setStyle({ opacity: !activeId || id === activeId ? 0.9 : 0.2, weight: id === activeId ? 5 : 3 });
      if (id === activeId && map) map.flyToBounds(line.getBounds(), { padding: [60, 60], duration: 0.8 });
    });
  }, [activeId]);

  return <div ref={el} className={`h-full w-full ${className}`} aria-label="Carte des sorties" role="region" />;
}
