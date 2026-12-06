import type { Product, ProductArt } from "@/lib/types";

/** How a product is drawn when it has no uploaded photo. */
export interface ArtLook {
  variant: string;
  body: string;
  accent: string;
  wired: boolean;
}

const INK = "#2C3245";
const WHITE = "#F4F6FA";

const COLOURS: [RegExp, string][] = [
  [/frost/i, "#A8CBE8"],
  [/navy/i, "#2B4480"],
  [/mineral/i, "#5E86A0"],
  [/space gr[ae]y/i, "#646C7D"],
  [/charcoal/i, "#4A5163"],
  [/ash|gr[ae]y/i, "#8C94A6"],
  [/white/i, WHITE],
  [/lilac|purple/i, "#B8A2EC"],
  [/pink|magenta/i, "#EE7FAE"],
  [/red/i, "#E2453F"],
  [/green/i, "#49B36B"],
  [/blue/i, "#4A84E8"],
  [/gold/i, "#D9A441"],
  [/maple|bamboo|rubberwood/i, "#D9AE78"],
  [/black|carbon/i, INK],
];

export function toHex(name: string | undefined): string | undefined {
  return name ? COLOURS.find(([re]) => re.test(name))?.[1] : undefined;
}

const BRAND_ACCENT: Record<string, string> = {
  Razer: "#4CD964",
  "Logitech G": "#36B7F0",
  SteelSeries: "#FF7A3D",
  Corsair: "#F5D033",
  HyperX: "#E2453F",
  "ASUS ROG": "#E8404A",
  Wooting: "#F7C948",
  Keychron: "#F2793B",
  Glorious: "#F7C948",
  Zowie: "#E2453F",
  Secretlab: "#D9A441",
  noblechairs: "#D9A441",
  AndaSeat: "#E2453F",
  "Nitro Concepts": "#E2453F",
  SENSE7: "#4A84E8",
  Audeze: "#B9C0CE",
};

/** Shape, and colours where the brand default is wrong. */
const LOOKS: Record<string, { variant?: string; body?: string; accent?: string }> = {
  "razer-deathadder-v3-pro": { variant: "ergo" },
  "zowie-ec2-c": { variant: "ergo" },
  "razer-basilisk-v3": { variant: "thumb" },
  "logitech-g502-x-plus": { variant: "thumb" },
  "steelseries-aerox-5-wireless": { variant: "shell" },
  "glorious-model-o-2-wireless": { variant: "shell" },

  "herman-miller-embody-logitech": { variant: "ergo" },
  "herman-miller-vantum-logitech": { variant: "ergo", accent: "#E2453F" },
  "secretlab-titan-evo-2022": { variant: "smooth" },
  "corsair-tc60-fabric": { variant: "smooth", accent: "#9AA3B5" },
  "noblechairs-hero": { variant: "smooth" },
  "razer-enki": { variant: "smooth" },

  "steelseries-arctis-nova-pro-wireless": { variant: "band" },
  "steelseries-arctis-nova-7-wireless": { variant: "band" },
  "steelseries-arctis-nova-1": { variant: "band" },
  "corsair-hs80-rgb-wireless": { variant: "band" },
  "logitech-g733-lightspeed": { variant: "band" },

  "artisan-hayate-otsu-xl": { variant: "pad", accent: "#E2453F" },
  "logitech-g-powerplay": { variant: "pad" },
  "corsair-mm700-rgb-extended": { variant: "pad" },
  "elgato-stream-deck-mk2": { variant: "deck" },
  "asus-rog-claymore-ii-keycaps": { variant: "caps" },
};

const DEFAULT_VARIANT: Record<ProductArt, string> = {
  mouse: "sym",
  keyboard: "tkl",
  headset: "pads",
  chair: "racing",
  desk: "desk",
  controller: "controller",
};

const spec = (p: Product, key: string) => p.specs.find(([k]) => k === key)?.[1] ?? "";

function keyboardLayout(p: Product): string {
  const form = `${spec(p, "Form factor")} ${p.blurb}`;
  if (/60\s?%/.test(form)) return "60";
  if (/75\s?%/.test(form)) return "75";
  if (/full/i.test(form)) return "full";
  return "tkl";
}

/** True when the product works without a cable. */
export function isWireless(p: Product): boolean {
  return /wireless|2\.4|bluetooth|\bBT\b|lightspeed/i.test(spec(p, "Connection"));
}

export function hasConnection(p: Product): boolean {
  return spec(p, "Connection") !== "";
}

/** `options` are the choices picked on the product page, e.g. { Color: "White" }. */
export function lookFor(p: Product, options?: Record<string, string>): ArtLook {
  const preset = LOOKS[p.id] ?? {};
  const colourName =
    options?.Color ?? options?.Top ?? p.swatches?.Color?.[0] ?? p.swatches?.Top?.[0];
  const [main, second] = (colourName ?? "").split("/");

  return {
    variant:
      preset.variant ?? (p.art === "keyboard" ? keyboardLayout(p) : DEFAULT_VARIANT[p.art]),
    body: toHex(main) ?? preset.body ?? INK,
    accent: toHex(second) ?? preset.accent ?? BRAND_ACCENT[p.brand] ?? "#FF7A3D",
    wired: hasConnection(p) && !isWireless(p),
  };
}

export function defaultLook(kind: ProductArt): ArtLook {
  return { variant: DEFAULT_VARIANT[kind], body: INK, accent: "#FF7A3D", wired: false };
}
