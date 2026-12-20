import { parseRoute, routeToPath } from "@/lib/geo";
import { GpsTrace } from "./GpsTrace";

export function RouteThumb({ route, className = "", stroke, width = 2.5 }: { route: string; className?: string; stroke?: string; width?: number }) {
  const d = routeToPath(parseRoute(route), 100, 100, 10);
  if (!d) return null;
  return <GpsTrace d={d} className={className} stroke={stroke} width={width} duration={1.8} />;
}
