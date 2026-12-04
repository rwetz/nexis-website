// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HEPTAGRAM_PATH } from "@/lib/mark";


let cached: THREE.BufferGeometry | null = null;

/**
 * Extrudes the mark into a bevelled solid about 2 units across, centred on
 * the origin and facing +Z. Built once and shared by every mesh.
 */
export function heptagramGeometry(): THREE.BufferGeometry {
  if (cached) return cached;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill-rule="evenodd" d="${HEPTAGRAM_PATH}"/></svg>`;
  const data = new SVGLoader().parse(svg);
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 70,
    curveSegments: 18,
    bevelEnabled: true,
    bevelThickness: 22,
    bevelSize: 9,
    bevelOffset: -1,
    bevelSegments: 10,
  });
  geo.center();
  // SVG space is y-down. A half turn about X reads it upright without
  // mirroring the winding (a negative scale would turn it inside out).
  geo.rotateX(Math.PI);
  geo.scale(2 / 860, 2 / 860, 2 / 860);
  // Weld the bevel rings so the normals run smooth across them: a liquid
  // surface should not show facets.
  geo.deleteAttribute("normal");
  geo.deleteAttribute("uv");
  const welded = mergeVertices(geo, 1e-5);
  welded.computeVertexNormals();
  cached = welded;
  return welded;
}

