import type { Product } from "@/lib/types";

const COLOURS: [RegExp, string][] = [
  [/frost/i, "#A8CBE8"],
  [/navy/i, "#23376B"],
  [/mineral/i, "#5E86A0"],
  [/space gr[ae]y/i, "#646870"],
  [/charcoal/i, "#45474D"],
  [/ash|gr[ae]y/i, "#8C8F96"],
  [/white/i, "#F2F2F0"],
  [/lilac|purple/i, "#A893D6"],
  [/pink|magenta/i, "#D9739C"],
  [/red/i, "#C4332E"],
  [/green/i, "#3F9A5C"],
  [/blue/i, "#3D70C9"],
  [/gold/i, "#BF9142"],
  [/maple|bamboo|rubberwood/i, "#C49A68"],
  [/black|carbon/i, "#17181A"],
];

export function toHex(name: string | undefined): string | undefined {
  return name ? COLOURS.find(([re]) => re.test(name))?.[1] : undefined;
}

const spec = (p: Product, key: string) => p.specs.find(([k]) => k === key)?.[1] ?? "";

/** True when the product works without a cable. */
export function isWireless(p: Product): boolean {
  return /wireless|2\.4|bluetooth|\bBT\b|lightspeed/i.test(spec(p, "Connection"));
}

export function hasConnection(p: Product): boolean {
  return spec(p, "Connection") !== "";
}

export interface KeyFigure {
  value: string;
  unit?: string;
  label: string;
}

/** Specs worth leading with, in order of preference. The first one that matches wins. */
const FIGURES: Partial<Record<Product["art"], [key: string, re: RegExp, unit: string, label: string][]>> = {
  mouse: [["Weight", /(\d+)\s*g/, "g", "Weight"]],
  keyboard: [
    ["Form factor", /TKL/, "", "Layout"],
    ["Form factor", /(\d+)\s*%/, "%", "Layout"],
  ],
  chair: [
    ["Weight limit", /(\d+)\s*kg/, "kg", "Weight limit"],
    ["Recline", /(\d+)\s*°/, "°", "Recline"],
  ],
  headset: [
    ["Battery", /(\d+)\+?\s*h/, "h", "Battery life"],
    ["Drivers", /(\d+)\s*mm/, "mm", "Drivers"],
  ],
  desk: [["Lifting capacity", /(\d+)\s*kg/, "kg", "Lifting capacity"]],
};

/** The one figure that sums a product up, shown where there is no photo. */
export function keyFigure(p: Product): KeyFigure {
  if (/full/i.test(spec(p, "Form factor"))) return { value: "100", unit: "%", label: "Layout" };
  for (const [key, re, unit, label] of FIGURES[p.art] ?? []) {
    const m = spec(p, key).match(re);
    if (m) return { value: m[1] ?? m[0], unit: unit || undefined, label };
  }
  // Anything else: the first spec that starts with a number, e.g. "15 LCD customizable".
  for (const [label, value] of p.specs) {
    const m = value.match(/^(\d+)(?:\s*(mm|cm|kg|g|h)\b)?/);
    if (m) {
      const isSize = /×/.test(value);
      return { value: m[1], unit: m[2] ?? (isSize ? "mm" : undefined), label: isSize ? "Width" : label };
    }
  }
  return { value: p.name.split(" ")[0], label: p.specs[0]?.[1] ?? p.catLabel };
}

/** Photography for a category, where there is some. */
export const CATEGORY_PHOTO: Record<string, string> = {
  chairs: "/assets/photo/chairs.webp",
  mice: "/assets/photo/mice.webp",
  keyboards: "/assets/photo/keyboards.webp",
  headsets: "/assets/photo/headsets.webp",
  accessories: "/assets/photo/accessories.webp",
};
