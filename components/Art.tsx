// Original SVG illustrations, so the sites need no stock photos or image licences.
import type { ReactNode } from "react";
import Photo from "./Photo";

const Svg = ({ w = 400, h = 260, label, children }: { w?: number; h?: number; label: string; children: ReactNode }) =>
  <svg className="art" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">{children}</svg>;

const R = (x: number, y: number, w: number, h: number, fill: string, rx = 0) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;
const C = (x: number, y: number, r: number, fill: string) => <circle cx={x} cy={y} r={r} fill={fill} />;
const P = (d: string, fill: string) => <path d={d} fill={fill} />;
const L = (d: string, stroke: string, width = 5) => <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;

/* ---------- restaurant ---------- */
// Deterministic scatter so server and browser draw the same picture.
const scatter = (n: number, spread: number, seed: number) => Array.from({ length: n }, (_, i) => {
  const a = (i * 137.5 + seed * 47) * Math.PI / 180, d = spread * Math.sqrt((i + .5) / n);
  return [Math.round(Math.cos(a) * d * 10) / 10, Math.round(Math.sin(a) * d * 10) / 10, (i * 53 + seed) % 180];
});
const bits = (n: number, spread: number, seed: number, rx: number, ry: number, fill: string) =>
  scatter(n, spread, seed).map(([x, y, r], i) => <ellipse key={`${seed}-${i}`} cx={x} cy={y} rx={rx} ry={ry} fill={fill} transform={`rotate(${r} ${x} ${y})`} />);
const plate = (rim = "#f4ece2", inner = "#fffaf3") => <>{C(4, 7, 84, "#00000033")}{C(0, 0, 84, rim)}{C(0, 0, 68, inner)}</>;
const pot = (sauce: string) => <>{C(4, 7, 80, "#00000040")}{R(-98, -13, 196, 26, "#2b2326", 12)}{C(0, 0, 80, "#2b2326")}{C(0, 0, 68, sauce)}</>;

const food: Record<string, ReactNode> = {
  "Chana chaat": <>{plate("#2f6f73", "#f3e3c3")}{bits(34, 52, 1, 9, 8, "#d9a557")}{bits(8, 40, 2, 16, 5, "#fdf8ee")}{bits(14, 46, 3, 4, 4, "#b4153f")}{bits(10, 42, 4, 6, 2, "#3f8a44")}</>,
  "Vegetable samosas": <>{plate()}{[[-28, -18, 0], [22, -26, 25], [-6, 22, -15]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>{P("M-30 18Q0 -44 30 18Q0 30 -30 18Z", "#d9912f")}{L("M-22 15Q0 -24 22 15", "#b56d1c", 3)}</g>)}{C(42, 30, 18, "#fff")}{C(42, 30, 13, "#4f8f3a")}</>,
  "Chicken tikka": <>{plate("#e7dccf")}{L("M-62 -24L62 4M-62 16L62 44", "#9a9aa0", 4)}{[0, 1].map(k => [-36, -10, 16, 40].map((x, i) => <g key={`${k}${x}`} transform={`translate(${x} ${-18 + k * 40 + i * 6}) rotate(${12 + i * 9})`}>{R(-12, -12, 23, 23, "#d8512a", 8)}{R(-8, -9, 9, 5, "#7c2414", 2)}</g>))}{bits(3, 60, 9, 12, 7, "#e9d94a")}</>,
  "Lamb seekh kebab": <>{plate()}{[-24, 4, 32].map((y, i) => <g key={y} transform={`rotate(-18) translate(0 ${y - 4})`}>{L("M-66 0H66", "#9a9aa0", 3)}{R(-46, -10, 92, 20, "#8a4a25", 10)}{L(`M${-30 + i * 4} -8V8M${-6 + i * 3} -8V8M${20 - i * 2} -8V8`, "#4f2812", 3)}</g>)}{bits(9, 58, 5, 8, 3, "#3f8a44")}</>,
  "Chicken karahi": <>{pot("#c8431f")}{bits(13, 48, 6, 15, 11, "#e8823a")}{bits(16, 52, 7, 9, 2, "#f6e3a0")}{bits(9, 46, 8, 10, 3, "#3f8a44")}</>,
  "Tadka daal": <>{pot("#6e3320")}{bits(40, 56, 10, 6, 5, "#3d1b12")}{L("M-34 -6C-14 -34 14 22 34 -10", "#f6ead8", 8)}{bits(7, 34, 11, 7, 3, "#3f8a44")}</>,
  "Lamb biryani": <>{plate("#1f5f66", "#f7e8bd")}{bits(90, 60, 12, 7, 2.4, "#fff6da")}{bits(34, 56, 13, 7, 2.4, "#f0a51d")}{bits(8, 42, 14, 14, 11, "#7a3b20")}{bits(9, 48, 15, 8, 5, "#f3d9a4")}{bits(8, 40, 16, 9, 3, "#3f8a44")}</>,
  "Butter naan": <>{plate("#b98d63", "#c9a077")}{P("M-58 6C-56 -52 8 -62 42 -34C74 -6 48 50 -2 58C-40 60 -60 34 -58 6Z", "#f1cf8c")}{bits(12, 44, 17, 11, 8, "#c98a3d")}{bits(7, 34, 18, 6, 4, "#8d5422")}{bits(11, 46, 19, 4, 2, "#3f8a44")}</>,
  "Kheer": <>{C(4, 7, 74, "#00000033")}{C(0, 0, 74, "#a65335")}{C(0, 0, 60, "#fbf0d6")}{bits(16, 42, 20, 6, 4, "#8fae4a")}{bits(9, 36, 21, 9, 2, "#e0721f")}{bits(6, 30, 22, 8, 5, "#c65a73")}</>,
};
const at = (name: string, x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}>{food[name]}</g>;

const DishArt = ({ name }: { name: string }) => <Svg w={200} h={200} label={`Illustration of ${name}`}><g transform="translate(100 100)">{food[name]}</g></Svg>;
const SpreadArt = () => (
  <Svg w={520} h={400} label="A table with karahi, biryani, naan, kebab and samosas">
    {R(0, 0, 520, 400, "#6a2c4d", 24)}{L("M0 90H520M0 200H520M0 310H520", "#5b2442", 3)}
    {at("Chicken karahi", 170, 150, 1.25)}{at("Lamb biryani", 388, 118, 1.05)}{at("Butter naan", 100, 318, .9)}
    {at("Lamb seekh kebab", 280, 318, .88)}{at("Vegetable samosas", 438, 290, .85)}
  </Svg>
);

/* ---------- photos, with the drawings as backup ---------- */
const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
export const Spread = () => <Photo name="hero-restaurant" alt="A platter of grilled food with sauces" ratio="13/10"><SpreadArt /></Photo>;
export const Dish = ({ name }: { name: string }) => <Photo name={slug(name)} alt={name} ratio="1/1"><DishArt name={name} /></Photo>;
