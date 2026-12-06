/* Further products for the four main categories. Prices and stock are starting
   values: adjust them in /admin, re-running the seed will not overwrite them. */

type Extra = {
  id: string;
  brand: string;
  name: string;
  fullName?: string;
  blurb: string;
  description: string;
  price: number;
  quantity: number;
  specs: [string, string][];
  options?: Record<string, string[]>;
  imageUrl?: string;
};

function group(catId: string, catLabel: string, art: string, code: string, items: Extra[]) {
  return items.map(({ options, specs, fullName, ...p }, i) => ({
    ...p,
    fullName: fullName ?? `${p.brand} ${p.name}`,
    sku: `HG-${code}-${101 + i}`,
    catId,
    catLabel,
    art,
    msrp: null,
    stock: "ok",
    stockLabel: "In Stock",
    imageUrl: p.imageUrl ?? null,
    verified: false,
    badge: null,
    specs: JSON.stringify(specs),
    swatches: options ? JSON.stringify(options) : null,
  }));
}

const chairs = group("chairs", "Gaming Chairs", "chair", "CH", [
  {
    id: "noblechairs-hero",
    brand: "noblechairs",
    name: "HERO",
    blurb: "Built-in lumbar · wide seat · 150 kg",
    description:
      "A wide, firm seat with the lumbar support built into the backrest, so there is no loose cushion to keep straightening. The cold-foam padding holds its shape, and the steel frame is rated for larger players.",
    price: 399,
    quantity: 9,
    specs: [["Material", "PU leather"], ["Lumbar", "Integrated, adjustable"], ["Armrests", "4D"], ["Frame", "Steel"], ["Weight limit", "150 kg"]],
    options: { Color: ["Black / Gold", "Black / White", "Black / Red"] },
  },
  {
    id: "noblechairs-epic",
    brand: "noblechairs",
    name: "EPIC",
    blurb: "Racing shape · 4D armrests · two cushions",
    description:
      "The classic noblechairs racing shape, with a slim profile, raised shoulder bolsters and separate neck and lumbar cushions you can move or take off.",
    price: 329,
    quantity: 12,
    specs: [["Material", "PU leather"], ["Lumbar", "Removable cushion"], ["Armrests", "4D"], ["Recline", "90–135°"], ["Weight limit", "120 kg"]],
    options: { Color: ["Black / Gold", "Black / Blue", "Black / Green", "White / Black"] },
  },
  {
    id: "andaseat-kaiser-3",
    brand: "AndaSeat",
    name: "Kaiser 3",
    blurb: "Magnetic head pillow · adjustable lumbar",
    description:
      "A large, flat seat for people who like to shift position or sit cross-legged. The lumbar support adjusts from dials in the backrest, and the memory-foam head pillow snaps on with magnets.",
    price: 449,
    quantity: 7,
    specs: [["Material", "PVC leather or linen fabric"], ["Lumbar", "Built-in, adjustable"], ["Head pillow", "Magnetic memory foam"], ["Armrests", "4D, magnetic tops"], ["Recline", "90–165°"]],
    options: { Size: ["L", "XL"], Color: ["Black / Red", "Ash Grey", "White / Black"] },
  },
  {
    id: "razer-iskur-v2",
    brand: "Razer",
    name: "Iskur V2",
    blurb: "Lumbar that follows your back · 152° recline",
    description:
      "The lumbar support swivels as you lean and turn, so your lower back stays supported when you reach for the mouse or sit back between rounds. Height and depth are set with dials on the side.",
    price: 649,
    quantity: 5,
    specs: [["Material", "EPU synthetic leather"], ["Lumbar", "6D adaptive, built-in"], ["Armrests", "4D"], ["Recline", "Up to 152°"], ["Weight limit", "136 kg"]],
    options: { Color: ["Black / Green", "Black"] },
  },
  {
    id: "razer-enki",
    brand: "Razer",
    name: "Enki",
    blurb: "Extra-wide seat · all-day comfort",
    description:
      "Built for comfort over long days. The seat base is wide and nearly flat, the shoulder arches are open so you are not pushed forward, and the two-texture cover stays comfortable for hours.",
    price: 399,
    quantity: 8,
    specs: [["Material", "EPU synthetic leather"], ["Seat", "Extra-wide, low side bolsters"], ["Armrests", "4D"], ["Recline", "Up to 152°"], ["Weight limit", "136 kg"]],
    options: { Color: ["Black / Green", "Black"] },
  },
  {
    id: "corsair-t3-rush",
    brand: "Corsair",
    name: "T3 Rush",
    blurb: "Soft fabric · reclines flat · 4D armrests",
    description:
      "A racing-style chair covered in breathable soft fabric instead of faux leather, which keeps it cooler in summer. The backrest reclines all the way down when you need a break.",
    price: 299,
    quantity: 14,
    specs: [["Material", "Soft breathable fabric"], ["Lumbar", "Memory foam cushion"], ["Armrests", "4D"], ["Recline", "90–180°"], ["Weight limit", "120 kg"]],
    options: { Color: ["Charcoal", "Grey / Charcoal", "Grey / White"] },
  },
  {
    id: "herman-miller-vantum-logitech",
    brand: "Herman Miller",
    name: "Vantum × Logitech G",
    fullName: "Herman Miller × Logitech G Vantum",
    blurb: "Supports a forward lean · breathable back",
    description:
      "Designed for the way people sit when they concentrate: upright and leaning in. The suspension back lets air through, and the headrest and thoracic support keep your upper body aligned.",
    price: 995,
    quantity: 3,
    specs: [["Back", "Breathable suspension"], ["Headrest", "Adjustable"], ["Support", "Thoracic and lumbar"], ["Posture", "Upright, reclined or leaning forward"]],
    options: { Color: ["Black / Red", "White / Black"] },
  },
  {
    id: "nitro-concepts-s300",
    brand: "Nitro Concepts",
    name: "S300",
    blurb: "Fabric cover · 135 kg · two cushions",
    description:
      "A solid fabric chair at a friendlier price. The cold-foam seat is wide enough for most builds, and both the neck and lumbar cushions are included.",
    price: 229,
    quantity: 18,
    specs: [["Material", "Breathable fabric"], ["Lumbar", "Removable cushion"], ["Armrests", "3D"], ["Recline", "90–135°"], ["Weight limit", "135 kg"]],
    options: { Color: ["Black / Red", "Black / Blue", "Black / White", "Black"] },
  },
]);

const mice = group("mice", "Gaming Mice", "mouse", "MO", [
  {
    id: "razer-viper-v3-pro",
    brand: "Razer",
    name: "Viper V3 Pro",
    blurb: "54 g · 35K sensor · 8,000 Hz wireless",
    description:
      "A 54 g symmetrical mouse made for fast shooters. The higher hump fills the palm better than older Vipers, and the included dongle polls at up to 8,000 Hz.",
    price: 179,
    quantity: 15,
    specs: [["Weight", "54 g"], ["Sensor", "Focus Pro 35K · 35,000 DPI"], ["Connection", "HyperSpeed Wireless / USB-C"], ["Battery", "Up to 95 hours at 1,000 Hz"], ["Polling rate", "Up to 8,000 Hz"]],
    options: { Color: ["Black", "White"] },
  },
  {
    id: "logitech-g502-x-plus",
    brand: "Logitech G",
    name: "G502 X Plus",
    fullName: "Logitech G502 X Plus",
    blurb: "Thumb rest · 13 controls · RGB",
    description:
      "The G502 shape with its thumb rest and a button for everything. Optical-mechanical switches keep the click crisp, and the scroll wheel switches between stepped and free-spinning.",
    price: 159,
    quantity: 13,
    specs: [["Weight", "106 g"], ["Sensor", "HERO 25K · 25,600 DPI"], ["Connection", "LIGHTSPEED Wireless / USB-C"], ["Buttons", "13 controls"], ["Switches", "LIGHTFORCE optical-mechanical"]],
    options: { Color: ["Black", "White"] },
  },
  {
    id: "razer-basilisk-v3",
    brand: "Razer",
    name: "Basilisk V3",
    blurb: "Thumb rest · 11 buttons · wired",
    description:
      "A right-handed mouse with a proper thumb rest, 11 programmable buttons and a wheel that can spin freely or click in steps. A good all-rounder for games and work.",
    price: 69,
    quantity: 26,
    specs: [["Weight", "101 g"], ["Sensor", "Focus+ · 26,000 DPI"], ["Connection", "USB-A wired"], ["Buttons", "11 programmable"], ["Wheel", "HyperScroll tilt wheel"]],
  },
  {
    id: "logitech-g305-lightspeed",
    brand: "Logitech G",
    name: "G305 Lightspeed",
    fullName: "Logitech G305 Lightspeed",
    blurb: "Wireless on a budget · 250 h battery",
    description:
      "The easy way into wireless. It runs for months on a single AA battery, uses the same LIGHTSPEED link as Logitech's pro mice, and its compact shape suits small and medium hands.",
    price: 49,
    quantity: 34,
    specs: [["Weight", "99 g with battery"], ["Sensor", "HERO · 12,000 DPI"], ["Connection", "LIGHTSPEED Wireless"], ["Battery", "Up to 250 hours (1 × AA)"], ["Buttons", "6"]],
    options: { Color: ["Black", "White", "Blue", "Lilac"] },
    imageUrl: "/assets/photo/g305.webp",
  },
  {
    id: "hyperx-pulsefire-haste-2-wireless",
    brand: "HyperX",
    name: "Pulsefire Haste 2 Wireless",
    blurb: "61 g · 26K sensor · 2.4 GHz and Bluetooth",
    description:
      "A light, simple symmetrical mouse with a closed shell. Use the 2.4 GHz dongle for games and Bluetooth for a laptop.",
    price: 89,
    quantity: 20,
    specs: [["Weight", "61 g"], ["Sensor", "HyperX 26K · 26,000 DPI"], ["Connection", "2.4 GHz Wireless / Bluetooth"], ["Battery", "Up to 100 hours"], ["Buttons", "6"]],
    options: { Color: ["White", "Black"] },
  },
  {
    id: "glorious-model-o-2-wireless",
    brand: "Glorious",
    name: "Model O 2 Wireless",
    blurb: "68 g · honeycomb shell · RGB",
    description:
      "The honeycomb mouse that made light shells popular, refined. Low and wide at the front, it suits claw and fingertip grips.",
    price: 99,
    quantity: 11,
    specs: [["Weight", "68 g"], ["Sensor", "BAMF 2.0 · 26,000 DPI"], ["Connection", "2.4 GHz Wireless / Bluetooth / USB-C"], ["Buttons", "6"], ["Shell", "Honeycomb"]],
    options: { Color: ["White", "Black"] },
  },
]);

const keyboards = group("keyboards", "Keyboards", "keyboard", "KB", [
  {
    id: "logitech-g-pro-x-tkl-lightspeed",
    brand: "Logitech G",
    name: "Pro X TKL Lightspeed",
    blurb: "TKL · wireless · 50 h battery",
    description:
      "A tournament keyboard without the cable. There is no number pad, so your mouse gets more room, and it comes with a carry case and media keys with a volume roller.",
    price: 199,
    quantity: 10,
    specs: [["Form factor", "TKL (80%)"], ["Switch", "GX mechanical"], ["Connection", "LIGHTSPEED 2.4 GHz / Bluetooth / USB-C"], ["Battery", "Up to 50 hours"], ["Keycaps", "Double-shot PBT"]],
    options: { Color: ["White", "Black", "Pink"], Switch: ["Tactile", "Linear", "Clicky"] },
  },
  {
    id: "razer-huntsman-v3-pro-tkl",
    brand: "Razer",
    name: "Huntsman V3 Pro TKL",
    blurb: "TKL · adjustable actuation · rapid trigger",
    description:
      "Analog optical switches let you choose how far each key travels before it registers, and rapid trigger resets a key the moment you lift. Both can be changed on the keyboard itself.",
    price: 239,
    quantity: 8,
    specs: [["Form factor", "TKL (80%)"], ["Switch", "Analog Optical Gen-2"], ["Actuation", "0.1–4.0 mm, adjustable"], ["Rapid trigger", "Yes"], ["Connection", "USB-C wired"], ["Keycaps", "Double-shot PBT"]],
  },
  {
    id: "corsair-k100-rgb",
    brand: "Corsair",
    name: "K100 RGB",
    blurb: "Full size · macro keys · control wheel",
    description:
      "Everything on one board: number pad, six macro keys, media controls and a programmable wheel. The aluminium frame and padded wrist rest make it a comfortable desk centrepiece.",
    price: 229,
    quantity: 6,
    specs: [["Form factor", "Full size"], ["Switch", "OPX optical or Cherry MX Speed"], ["Macro keys", "6"], ["Connection", "USB wired"], ["Body", "Brushed aluminium"], ["Wrist rest", "Magnetic, included"]],
    options: { Switch: ["OPX Optical", "Cherry MX Speed"] },
  },
  {
    id: "keychron-v1",
    brand: "Keychron",
    name: "V1",
    blurb: "75% · hot-swap · QMK/VIA",
    description:
      "A friendly first custom keyboard. Pull the switches out and try others without soldering, and remap any key with VIA. The 75% layout keeps the arrows and function row.",
    price: 94,
    quantity: 22,
    specs: [["Form factor", "75%"], ["Switch", "Keychron K Pro, hot-swappable"], ["Connection", "USB-C wired"], ["Firmware", "QMK + VIA"], ["Keycaps", "Double-shot PBT"]],
    options: { Color: ["Navy Blue", "Carbon Black"], Switch: ["Red (Linear)", "Brown (Tactile)"] },
  },
  {
    id: "hyperx-alloy-origins-60",
    brand: "HyperX",
    name: "Alloy Origins 60",
    blurb: "60% · aluminium body · linear switches",
    description:
      "A compact board with a full aluminium body that stays put. The 60% layout leaves the most room for low-sensitivity aiming, and the cable detaches for travel.",
    price: 99,
    quantity: 17,
    specs: [["Form factor", "60%"], ["Switch", "HyperX Red (Linear)"], ["Connection", "USB-C wired, detachable"], ["Body", "Aluminium"], ["Keycaps", "Double-shot PBT"]],
  },
  {
    id: "steelseries-apex-3",
    brand: "SteelSeries",
    name: "Apex 3",
    blurb: "Full size · quiet · water resistant",
    description:
      "Quiet keys for shared rooms and late nights. It shrugs off spills, has a number pad and media roller, and comes with a magnetic wrist rest.",
    price: 59,
    quantity: 30,
    specs: [["Form factor", "Full size"], ["Switch", "Whisper-quiet membrane"], ["Rating", "IP32 water resistant"], ["Connection", "USB wired"], ["RGB", "10 zones"], ["Wrist rest", "Magnetic, included"]],
  },
]);

const headsets = group("headsets", "Headsets", "headset", "HS", [
  {
    id: "steelseries-arctis-nova-7-wireless",
    brand: "SteelSeries",
    name: "Arctis Nova 7 Wireless",
    blurb: "Game and phone audio together · 38 h",
    description:
      "Connects to your PC over 2.4 GHz and your phone over Bluetooth at the same time, so you can take a call without leaving the game. The elastic band spreads the weight evenly.",
    price: 179,
    quantity: 16,
    specs: [["Drivers", "40 mm"], ["Connection", "2.4 GHz + Bluetooth"], ["Battery", "Up to 38 hours"], ["Mic", "Retractable"], ["Weight", "325 g"]],
    options: { Color: ["Black", "White"] },
  },
  {
    id: "steelseries-arctis-nova-1",
    brand: "SteelSeries",
    name: "Arctis Nova 1",
    blurb: "236 g · 3.5 mm · works with everything",
    description:
      "A very light wired headset that plugs into a PC, console or phone. The microphone slides away into the ear cup when you only want to listen.",
    price: 59,
    quantity: 29,
    specs: [["Drivers", "40 mm"], ["Connection", "3.5 mm wired"], ["Mic", "Retractable"], ["Weight", "236 g"]],
    options: { Color: ["White", "Black"] },
  },
  {
    id: "hyperx-cloud-iii",
    brand: "HyperX",
    name: "Cloud III",
    blurb: "53 mm drivers · memory foam · wired",
    description:
      "The comfortable Cloud shape with larger angled drivers and a clearer microphone. The aluminium frame bends without breaking, and adapters for USB-C and USB-A are in the box.",
    price: 99,
    quantity: 25,
    specs: [["Drivers", "53 mm, angled"], ["Connection", "3.5 mm / USB-C / USB-A wired"], ["Mic", "Detachable, 10 mm"], ["Frame", "Aluminium"], ["Ear cups", "Memory foam + leatherette"]],
    options: { Color: ["Black / Red", "Black"] },
  },
  {
    id: "logitech-g733-lightspeed",
    brand: "Logitech G",
    name: "G733 Lightspeed",
    fullName: "Logitech G733 Lightspeed",
    blurb: "278 g · colourful · 29 h battery",
    description:
      "A light wireless headset with a soft reversible strap and lighting on the front. It comes in colours most headsets do not.",
    price: 129,
    quantity: 19,
    specs: [["Drivers", "40 mm PRO-G"], ["Connection", "LIGHTSPEED 2.4 GHz"], ["Battery", "Up to 29 hours, lighting off"], ["Mic", "Detachable"], ["Weight", "278 g"]],
    options: { Color: ["Lilac", "Blue", "White", "Black"] },
  },
  {
    id: "corsair-hs80-rgb-wireless",
    brand: "Corsair",
    name: "HS80 RGB Wireless",
    blurb: "Floating headband · broadcast-style mic",
    description:
      "The floating headband takes pressure off the top of your head, and the ear pads are soft fabric. Flip the microphone up to mute.",
    price: 149,
    quantity: 10,
    specs: [["Drivers", "50 mm"], ["Connection", "Slipstream 2.4 GHz Wireless / USB"], ["Battery", "Up to 20 hours"], ["Mic", "Omnidirectional, flip to mute"]],
    options: { Color: ["Black", "White"] },
  },
  {
    id: "razer-barracuda-x",
    brand: "Razer",
    name: "Barracuda X",
    blurb: "250 g · 2.4 GHz and Bluetooth",
    description:
      "One headset for the desk and the bus. Take the microphone off and it looks like everyday headphones, then plug in the USB-C dongle for PC, console or handheld.",
    price: 99,
    quantity: 21,
    specs: [["Drivers", "TriForce 40 mm"], ["Connection", "2.4 GHz Wireless / Bluetooth"], ["Battery", "Up to 50 hours"], ["Mic", "Detachable"], ["Weight", "250 g"]],
    options: { Color: ["Black", "White", "Pink"] },
  },
  {
    id: "audeze-maxwell",
    brand: "Audeze",
    name: "Maxwell",
    blurb: "90 mm planar drivers · 80 h battery",
    description:
      "Planar magnetic drivers, the kind found in studio headphones, in a wireless gaming headset. It is heavier than most, with sound detail to match.",
    price: 329,
    quantity: 4,
    specs: [["Drivers", "90 mm planar magnetic"], ["Connection", "2.4 GHz Wireless / Bluetooth / USB-C / 3.5 mm"], ["Battery", "80+ hours"], ["Mic", "Detachable boom"], ["Weight", "490 g"]],
  },
]);

export const EXTRA_PRODUCTS = [...chairs, ...mice, ...keyboards, ...headsets];
