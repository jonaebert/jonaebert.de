#!/usr/bin/env python3
"""Wandelt die Stadtbezirke der Stadt Braunschweig (Shapefile, EPSG:25832) in SVG-Pfade um.

Aufruf:  python3 scripts/stadtbezirke-svg.py <Pfad zu SP_Stadtbezirke2021_area.shp> > src/lib/data/stadtbezirke.ts
Benötigt: pip install pyshp

Datenquelle: Stadt Braunschweig – Open GeoData, 2021, Lizenz: dl-de/by-2-0
https://www2.braunschweig.de/opendata/geofachdaten/stadtbezirke2021.zip
Die Daten werden vereinfacht (Douglas-Peucker) und in ein SVG-Koordinatensystem verschoben.
UTM-Koordinaten sind bereits eben, eine Umrechnung ist nicht nötig (Norden = oben).
"""
import json
import sys

import shapefile

SCALE = 40.0  # Meter pro SVG-Einheit
TOLERANCE = 0.25  # SVG-Einheiten (ca. 10 m)


def rdp(points, eps):
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = (dx * dx + dy * dy) ** 0.5 or 1e-9
    idx, dmax = 0, 0.0
    for i in range(1, len(points) - 1):
        d = abs(dy * points[i][0] - dx * points[i][1] + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            idx, dmax = i, d
    if dmax > eps:
        left = rdp(points[: idx + 1], eps)
        return left[:-1] + rdp(points[idx:], eps)
    return [points[0], points[-1]]


def main(path):
    reader = shapefile.Reader(path)
    x0, y1 = reader.bbox[0], reader.bbox[3]
    width = (reader.bbox[2] - x0) / SCALE
    height = (y1 - reader.bbox[1]) / SCALE
    bezirke = []
    for rec in reader.shapeRecords():
        name, num, _wahl = rec.record
        pts = [((x - x0) / SCALE, (y1 - y) / SCALE) for x, y in rec.shape.points]
        # Geschlossener Ring: am weitesten entfernten Punkt teilen, sonst fällt der Ring in sich zusammen
        if pts[0] == pts[-1]:
            pts = pts[:-1]
        far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
        pts = rdp(pts[: far + 1], TOLERANCE)[:-1] + rdp(pts[far:] + [pts[0]], TOLERANCE)[:-1]
        area = cx = cy = 0.0
        for (xa, ya), (xb, yb) in zip(pts, pts[1:] + pts[:1]):
            c = xa * yb - xb * ya
            area += c
            cx += (xa + xb) * c
            cy += (ya + yb) * c
        area /= 2
        cx, cy = cx / (6 * area), cy / (6 * area)
        d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"
        bezirke.append({"num": num, "name": name, "d": d, "cx": round(cx), "cy": round(cy)})
    bezirke.sort(key=lambda b: b["num"])
    print("// Automatisch erzeugt mit scripts/stadtbezirke-svg.py – nicht von Hand ändern.")
    print("// Datenquelle: Stadt Braunschweig – Open GeoData, 2021, Lizenz: dl-de/by-2-0 (vereinfacht)")
    print(f"export const stadtbezirkeViewBox = '0 0 {width:.0f} {height:.0f}';")
    print("export type Stadtbezirk = { num: string; name: string; d: string; cx: number; cy: number };")
    print("export const stadtbezirke: Stadtbezirk[] = " + json.dumps(bezirke, ensure_ascii=False, indent="\t") + ";")


if __name__ == "__main__":
    main(sys.argv[1])
