/*
  What the LiDAR article's two scenes share and the page needs before either:
  no three.js in here, so the page can check for WebGL and start the downloads
  without it.
*/
import { gunzip } from '@/lib/unpack';
import { unpackScan } from './unpackScan';

export const BASE = '/stackchan-lidar/';

/* The infrared palette: depth runs from a pale warm white near the robot through amber and laser
   orange to a deep plum far away. */
export const DEPTH_GLSL = /* glsl */ `
  vec3 depthRamp(float r) {
    float t = clamp((r - 0.7) / 1.8, 0.0, 1.0);
    vec3 a = vec3(1.0, 0.94, 0.80), b = vec3(1.0, 0.69, 0.36), c = vec3(1.0, 0.36, 0.22), d = vec3(0.42, 0.12, 0.23);
    return t < 0.33 ? mix(a, b, t / 0.33) : t < 0.66 ? mix(b, c, (t - 0.33) / 0.33) : mix(c, d, (t - 0.66) / 0.34);
  }`;

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

let scan: Promise<ArrayBuffer> | null = null;
/** The scan as scan.bin holds it (see lidarScene.ts), from its packed copy where the browser can open it. */
export function loadScan(): Promise<ArrayBuffer> {
  if (!scan) {
    scan = gunzip(BASE + 'scan.bin').then((z) => (z ? unpackScan(z) : fetch(BASE + 'scan.bin').then((r) => { if (!r.ok) throw new Error('scan.bin: ' + r.status); return r.arrayBuffer(); })));
    scan.catch(() => { scan = null; });
  }
  return scan;
}
