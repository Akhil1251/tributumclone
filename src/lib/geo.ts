import "server-only";
import { geoNaturalEarth1, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world110 from "world-atlas/countries-110m.json";
import world50 from "world-atlas/countries-50m.json";
import { markets } from "@/data/markets";

/* Pre-computes every SVG path on the server so the browser only
   receives lightweight path strings — no map library in the bundle. */

export const MAP_W = 1000;
export const MAP_H = 560;

export type MapMarket = (typeof markets)[number] & {
  d: string;
  point: [number, number];
  arc: string;
};

export type MapData = {
  base: string[];
  markets: MapMarket[];
  hq: [number, number];
};

function toFeatures(topo: unknown) {
  const t = topo as Topology<{ countries: GeometryCollection }>;
  return (feature(t, t.objects.countries) as FeatureCollection<Geometry>)
    .features as Feature<Geometry>[];
}

let cache: MapData | null = null;

export function getMapData(): MapData {
  if (cache) return cache;

  const base = toFeatures(world110).filter(
    (f) => f.id !== "010", // drop Antarctica
  );
  const detailed = toFeatures(world50);

  // Frame the map around the region of operations (UK → Mongolia → South Africa)
  const frame: Feature = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "MultiPoint",
      coordinates: [
        [-22, 58],
        [128, 58],
        [128, -36],
        [-22, -36],
      ],
    },
  };
  const projection = geoNaturalEarth1()
    .rotate([-50, 0])
    .fitExtent(
      [
        [8, 8],
        [MAP_W - 8, MAP_H - 8],
      ],
      frame,
    );
  const path = geoPath(projection);

  const hqMarket = markets.find((m) => m.hq)!;
  const hq = projection(hqMarket.coords!) as [number, number];

  const out: MapMarket[] = markets.map((m) => {
    const f = detailed.find((g) => String(g.id) === m.id);
    const d = f ? path(f) ?? "" : "";
    const pt = (
      m.coords ? projection(m.coords) : f ? projection(geoCentroid(f)) : [0, 0]
    ) as [number, number];

    // Gentle curved arc from the India HQ to the market
    const [x1, y1] = hq;
    const [x2, y2] = pt;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const arc = m.hq
      ? ""
      : `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${(my - dist * 0.28).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;

    return { ...m, d, point: pt, arc };
  });

  cache = {
    base: base.map((f) => path(f) ?? "").filter(Boolean),
    markets: out,
    hq,
  };
  return cache;
}
