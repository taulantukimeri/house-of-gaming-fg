import { defaultLook, lookFor, type ArtLook } from "@/lib/art-look";
import type { Product, ProductArt as ArtKind } from "@/lib/types";

/* Flat illustrations used wherever a product has no uploaded photo. */

function mix(a: string, b: string, t: number): string {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return (
    "#" +
    [0, 1, 2]
      .map((i) => Math.round(ch(a, i) * (1 - t) + ch(b, i) * t).toString(16).padStart(2, "0"))
      .join("")
  );
}
const dark = (c: string, t = 0.3) => mix(c, "#0B1020", t);
const light = (c: string, t = 0.18) => mix(c, "#FFFFFF", t);
const SHADOW = "rgba(11,16,32,0.16)";

/* ── Mouse ─────────────────────────────────────────────── */

const MOUSE = {
  sym: "M120 26C154 26 171 48 171 86C171 110 165 124 168 150C172 190 152 216 120 216C88 216 68 190 72 150C75 124 69 110 69 86C69 48 86 26 120 26Z",
  ergo: "M112 28C150 22 174 46 176 88C177 114 181 132 179 158C176 196 150 218 118 216C86 214 66 190 69 156C71 136 81 124 77 104C70 70 78 34 112 28Z",
};

function Mouse({ body, accent, variant, wired }: ArtLook) {
  const ergo = variant === "ergo" || variant === "thumb";
  const shape = ergo ? MOUSE.ergo : MOUSE.sym;
  const seam = dark(body, 0.45);
  return (
    <g transform="rotate(16 120 120)">
      {wired && (
        <path d="M120 30C120 8 104 2 110 -14S140 -30 134 -50" fill="none" stroke={dark(body, 0.3)} strokeWidth="6" strokeLinecap="round" />
      )}
      <path d={shape} fill={SHADOW} transform="translate(14 10)" />
      {variant === "thumb" && (
        <path d="M80 100C66 116 50 140 48 162C47 180 58 190 76 192Z" fill={dark(body, 0.25)} />
      )}
      <path d={shape} fill={body} />
      {/* right-hand shade and left-hand light */}
      <path
        d={ergo
          ? "M150 40C168 52 175 68 176 88C177 114 181 132 179 158C176 196 150 218 118 216C148 206 160 180 160 150C160 118 166 78 150 40Z"
          : "M148 38C164 48 171 64 171 86C171 110 165 124 168 150C172 190 152 216 120 216C144 206 154 184 152 152C150 122 160 78 148 38Z"}
        fill={dark(body, 0.22)}
      />
      <path d="M88 50C80 62 79 78 81 92L92 94C90 76 92 60 100 46C96 45 91 46 88 50Z" fill={light(body, 0.22)} />
      {/* main buttons */}
      <path d="M120 27V106M72 104C92 114 148 114 170 104" fill="none" stroke={seam} strokeWidth="3" strokeLinecap="round" />
      <rect x="110" y="48" width="20" height="40" rx="10" fill={seam} />
      <rect x="114.5" y="54" width="11" height="28" rx="5.5" fill={accent} />
      <path d="M114.5 62h11M114.5 68h11M114.5 74h11" stroke={dark(accent, 0.35)} strokeWidth="2" />
      {/* side buttons */}
      <path d="M77 116C76 124 75 128 74 134M74 139C73 146 73 150 73 156" stroke={seam} strokeWidth="7" strokeLinecap="round" />
      {variant === "thumb" && (
        <path d="M57 160L67 157M57 171L68 169" stroke={accent} strokeWidth="5" strokeLinecap="round" />
      )}
      {variant === "shell" ? (
        [[104, 132], [120, 132], [136, 132], [96, 146], [112, 146], [128, 146], [144, 146], [104, 160], [120, 160], [136, 160], [112, 174], [128, 174], [120, 188]].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y - 6}l5.2 3v6l-5.2 3l-5.2-3v-6z`} fill={seam} />
        ))
      ) : (
        <rect x="111" y="176" width="18" height="5" rx="2.5" fill={accent} />
      )}
    </g>
  );
}

/* ── Keyboard ──────────────────────────────────────────── */

type Key = { x: number; y: number; w: number; h?: number; mod?: boolean; hot?: boolean };

function keysFor(layout: string): { keys: Key[]; w: number; h: number; knob?: [number, number] } {
  const keys: Key[] = [];
  const top = layout === "60" ? 0 : layout === "75" ? 1.1 : 1.35;
  const run = (y: number, widths: number[], isMod: (i: number) => boolean, hot?: number) => {
    let x = 0;
    widths.forEach((w, i) => {
      keys.push({ x, y, w, mod: isMod(i), hot: i === hot });
      x += w;
    });
  };
  const ones = (n: number) => Array<number>(n).fill(1);
  const ends = (n: number) => (i: number) => i === 0 || i === n - 1;

  run(top, [...ones(13), 2], (i) => i === 13, layout === "60" ? 0 : undefined);
  run(top + 1, [1.5, ...ones(12), 1.5], ends(14));
  run(top + 2, [1.75, ...ones(11), 2.25], ends(13), 12);
  if (layout === "75") {
    run(top + 3, [2.25, ...ones(10), 1.75, 1], (i) => i === 0 || i > 10);
    run(top + 4, [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1], (i) => i !== 3);
    run(0, ones(14), (i) => i === 0 || (i > 4 && i < 9) || i > 12, 0);
    for (let r = 0; r < 4; r++) keys.push({ x: 15, y: top + r, w: 1, mod: true });
    return { keys, w: 16, h: top + 5, knob: [15.4, 0.5] };
  }
  run(top + 3, [2.25, ...ones(10), 2.75], ends(12));
  run(top + 4, [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25], (i) => i !== 3);
  if (layout === "60") return { keys, w: 15, h: 5 };

  [0, 2, 3, 4, 5, 6.5, 7.5, 8.5, 9.5, 11, 12, 13, 14].forEach((x, i) =>
    keys.push({ x, y: 0, w: 1, mod: i === 0 || (i > 4 && i < 9), hot: i === 0 })
  );
  for (let c = 0; c < 3; c++) {
    for (const y of [0, top, top + 1]) keys.push({ x: 15.3 + c, y, w: 1, mod: true });
    keys.push({ x: 15.3 + c, y: top + 4, w: 1, mod: true });
  }
  keys.push({ x: 16.3, y: top + 3, w: 1, mod: true });
  if (layout !== "full") return { keys, w: 18.3, h: top + 5 };

  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    keys.push({ x: 18.6 + c, y: top + r, w: 1, mod: r === 0 });
  }
  keys.push({ x: 18.6, y: top + 4, w: 2 }, { x: 20.6, y: top + 4, w: 1 });
  keys.push({ x: 21.6, y: top, w: 1, mod: true }, { x: 21.6, y: top + 1, w: 1, h: 2, mod: true }, { x: 21.6, y: top + 3, w: 1, h: 2, mod: true });
  return { keys, w: 22.6, h: top + 5 };
}

function Keyboard({ body, accent, variant, wired }: ArtLook) {
  const { keys, w, h, knob } = keysFor(variant);
  const pad = 0.55;
  // Smaller layouts are drawn a little smaller, so sizes compare honestly.
  const width = variant === "60" ? 212 : variant === "75" ? 222 : variant === "full" ? 250 : 236;
  const u = width / (w + pad * 2);
  const H = (h + pad * 2) * u;
  const isLight = body === "#F4F6FA";
  const alpha = isLight ? "#FFFFFF" : mix(body, "#DDE3F0", 0.82);
  const mod = isLight ? "#C9D1E0" : light(body, 0.2);
  const shell = isLight ? "#DCE2ED" : body;
  return (
    <g transform={`rotate(-16 120 120) translate(${120 - width / 2} ${120 - H / 2})`}>
      {wired && (
        <path d={`M${width * 0.3} 2C${width * 0.3} -26 ${width * 0.46} -14 ${width * 0.46} -44`} fill="none" stroke={dark(shell, 0.3)} strokeWidth="5" strokeLinecap="round" />
      )}
      <rect x="8" y="13" width={width} height={H} rx="9" fill={SHADOW} />
      <rect y="6" width={width} height={H} rx="9" fill={dark(shell, 0.4)} />
      <rect width={width} height={H} rx="9" fill={shell} />
      <rect x={pad * u * 0.6} y={pad * u * 0.6} width={width - pad * u * 1.2} height={H - pad * u * 1.2} rx="5" fill={dark(shell, isLight ? 0.2 : 0.4)} />
      {keys.map((k) => {
        const base = k.hot ? accent : k.mod ? mod : alpha;
        const x = (k.x + pad) * u + u * 0.05;
        const y = (k.y + pad) * u + u * 0.05;
        const kw = k.w * u - u * 0.1;
        const kh = (k.h ?? 1) * u - u * 0.1;
        return (
          <g key={`${k.x}-${k.y}`}>
            <rect x={x} y={y} width={kw} height={kh} rx={u * 0.17} fill={dark(base, 0.2)} />
            <rect x={x + u * 0.1} y={y + u * 0.04} width={kw - u * 0.2} height={kh - u * 0.24} rx={u * 0.13} fill={base} />
          </g>
        );
      })}
      {knob && (
        <>
          <circle cx={(knob[0] + pad) * u} cy={(knob[1] + pad) * u} r={u * 0.52} fill={dark(accent, 0.3)} />
          <circle cx={(knob[0] + pad) * u} cy={(knob[1] + pad) * u - 1} r={u * 0.42} fill={accent} />
        </>
      )}
    </g>
  );
}

/* ── Headset ───────────────────────────────────────────── */

function Headset({ body, accent, variant, wired }: ArtLook) {
  const band = variant === "band";
  const cushion = dark(body, body === "#F4F6FA" ? 0.22 : 0.45);
  const cup = (
    <>
      <path d="M50 96V122" stroke={dark(body, 0.2)} strokeWidth="11" strokeLinecap="round" />
      <rect x="62" y="114" width="30" height="82" rx="15" fill={cushion} />
      <path d="M74 110C80 110 80 118 80 124V186C80 194 80 200 72 200C46 200 30 182 30 155S48 110 74 110Z" fill={body} />
      <path d="M72 200C46 200 30 182 30 155C30 146 32 138 36 131C36 168 50 188 80 190C80 196 78 200 72 200Z" fill={dark(body, 0.22)} />
      <ellipse cx="55" cy="154" rx="13" ry="22" fill={dark(body, 0.35)} />
      <ellipse cx="55" cy="154" rx="13" ry="22" fill="none" stroke={accent} strokeWidth="4" />
    </>
  );
  return (
    <g transform="rotate(-7 120 120)">
      <path d="M40 206C70 222 170 222 208 204C204 224 160 232 122 232S44 224 40 206Z" fill={SHADOW} />
      {wired && (
        <path d="M60 198C62 222 84 214 92 226S84 250 100 258" fill="none" stroke={dark(body, 0.3)} strokeWidth="5" strokeLinecap="round" />
      )}
      {band ? (
        <>
          <path d="M50 104C50 2 190 2 190 104" fill="none" stroke={body} strokeWidth="11" />
          <path d="M58 92C70 40 170 40 182 92" fill="none" stroke={accent} strokeWidth="13" strokeLinecap="round" />
          <path d="M66 84C82 50 158 50 174 84" fill="none" stroke={dark(accent, 0.28)} strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M50 100C50 4 190 4 190 100" fill="none" stroke={body} strokeWidth="21" strokeLinecap="round" />
          <path d="M66 82C78 34 162 34 174 82" fill="none" stroke={cushion} strokeWidth="13" strokeLinecap="round" />
          <path d="M78 38C92 24 112 21 128 22" fill="none" stroke={light(body, 0.28)} strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {cup}
      <g transform="matrix(-1 0 0 1 240 0)">{cup}</g>
      <path d="M56 190C62 214 84 220 104 214" fill="none" stroke={dark(body, 0.35)} strokeWidth="6" strokeLinecap="round" />
      <rect x="98" y="204" width="30" height="16" rx="8" fill={dark(body, 0.45)} transform="rotate(-14 113 212)" />
      <circle cx="119" cy="210" r="3" fill={accent} />
    </g>
  );
}

/* ── Chair ─────────────────────────────────────────────── */

function Chair({ body, accent, variant }: ArtLook) {
  const metal = "#3A4156";
  const deep = dark(body, 0.28);
  const arm = (
    <>
      <path d="M57 130V160C57 168 64 170 76 170" fill="none" stroke={metal} strokeWidth="8" strokeLinejoin="round" />
      <rect x="38" y="120" width="36" height="12" rx="6" fill={dark(body, 0.45)} />
      <rect x="38" y="120" width="36" height="6" rx="3" fill={body} />
    </>
  );
  return (
    <g transform="translate(120 120) scale(1.08) translate(-120 -124)">
      <ellipse cx="120" cy="229" rx="74" ry="8" fill={SHADOW} />
      {/* base */}
      <rect x="112" y="178" width="16" height="30" fill={metal} />
      <rect x="112" y="178" width="6" height="30" fill={light(metal, 0.25)} />
      <path d="M120 204L60 218M120 204L92 226M120 204L148 226M120 204L180 218" stroke={metal} strokeWidth="9" strokeLinecap="round" />
      {[[60, 223], [92, 229], [148, 229], [180, 223]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6.5" fill="#1C2233" />
      ))}

      {variant === "ergo" && (
        <>
          <path d="M120 40V168" stroke={metal} strokeWidth="12" strokeLinecap="round" />
          <path d="M92 34C104 26 136 26 148 34C164 62 168 104 158 146C140 156 100 156 82 146C72 104 76 62 92 34Z" fill={body} />
          {[52, 68, 84, 100, 116, 132].map((y, i) => (
            <path key={y} d={`M${90 - i} ${y}C104 ${y + 7} 136 ${y + 7} ${150 + i} ${y}`} fill="none" stroke={light(body, 0.24)} strokeWidth="4" strokeLinecap="round" />
          ))}
          <path d="M120 38V150" stroke={accent} strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {variant === "racing" && (
        <>
          <path d="M90 20C92 6 148 6 150 20L155 52C176 58 180 78 175 100L166 154H74L65 100C60 78 64 58 85 52Z" fill={deep} />
          <path d="M85 52C64 58 60 78 65 100L74 154H88L80 98C78 80 80 66 92 60ZM155 52C176 58 180 78 175 100L166 154H152L160 98C162 80 160 66 148 60Z" fill={accent} />
          <path d="M98 20C100 12 140 12 142 20L148 62C154 74 154 88 151 104L145 154H95L89 104C86 88 86 74 92 62Z" fill={body} />
          <path d="M97 44L109 48V58L95 54ZM143 44L131 48V58L145 54Z" fill="#141A2B" />
          <rect x="100" y="20" width="40" height="18" rx="8" fill={light(body, 0.14)} />
          <rect x="96" y="112" width="48" height="26" rx="11" fill={light(body, 0.14)} />
          <path d="M106 125H134" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {variant === "smooth" && (
        <>
          <path d="M92 18C96 8 144 8 148 18C152 34 154 44 160 54C172 72 172 96 166 122L160 156H80L74 122C68 96 68 72 80 54C86 44 88 34 92 18Z" fill={body} />
          <path d="M160 54C172 72 172 96 166 122L160 156H146C154 120 158 88 146 56C142 44 142 28 140 12C144 13 147 15 148 18C152 34 154 44 160 54Z" fill={deep} />
          <path d="M94 58C86 88 88 122 94 152M146 58C154 88 152 122 146 152" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="99" y="20" width="42" height="24" rx="11" fill={light(body, 0.16)} />
          <path d="M100 84H140M98 104H142M99 124H141" stroke={deep} strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* seat */}
      <path d="M68 154C84 146 156 146 172 154L182 172C186 188 54 188 58 172Z" fill={deep} />
      <path d="M72 150C88 142 152 142 168 150L178 166C180 178 60 178 62 166Z" fill={body} />
      <path d="M90 149C104 145 136 145 150 149L154 170C134 174 106 174 86 170Z" fill={light(body, 0.14)} />
      {variant === "racing" && (
        <path d="M72 150L62 166C61 171 70 173 80 174L86 148ZM168 150L178 166C179 171 170 173 160 174L154 148Z" fill={accent} />
      )}
      {arm}
      <g transform="matrix(-1 0 0 1 240 0)">{arm}</g>
    </g>
  );
}

/* ── Desk and accessories ──────────────────────────────── */

function Desk({ body, accent }: ArtLook) {
  const metal = "#3A4156";
  return (
    <>
      <ellipse cx="120" cy="206" rx="100" ry="7" fill={SHADOW} />
      <path d="M52 124V196M188 124V196" stroke={metal} strokeWidth="13" />
      <path d="M52 124V158M188 124V158" stroke={light(metal, 0.2)} strokeWidth="17" />
      <path d="M30 200H76M164 200H210" stroke={metal} strokeWidth="9" strokeLinecap="round" />
      <path d="M52 138H188" stroke={metal} strokeWidth="8" />
      <rect x="12" y="110" width="216" height="16" rx="5" fill={dark(body, 0.25)} />
      <rect x="12" y="108" width="216" height="10" rx="5" fill={body} />
      <path d="M120 88V106M100 107H140" stroke={metal} strokeWidth="7" strokeLinecap="round" />
      <rect x="72" y="32" width="96" height="60" rx="6" fill="#1C2233" />
      <rect x="77" y="37" width="86" height="50" rx="3" fill={accent} />
      <path d="M77 76L104 54L122 68L140 50L163 70V84A3 3 0 0 1 160 87H80A3 3 0 0 1 77 84Z" fill={dark(accent, 0.35)} />
      <rect x="186" y="116" width="22" height="9" rx="3" fill={accent} />
    </>
  );
}

function Accessory({ body, accent, variant }: ArtLook) {
  if (variant === "pad") {
    return (
      <g transform="rotate(-12 120 120)">
        <rect x="18" y="66" width="220" height="126" rx="12" fill={SHADOW} />
        <rect x="10" y="56" width="220" height="126" rx="12" fill={accent} />
        <rect x="14" y="60" width="212" height="118" rx="9" fill={body} />
        <path d="M14 146C70 118 108 176 226 108V169A9 9 0 0 1 217 178H23A9 9 0 0 1 14 169Z" fill={light(body, 0.1)} />
        <rect x="188" y="158" width="26" height="8" rx="2" fill={accent} />
      </g>
    );
  }
  if (variant === "deck" || variant === "caps") {
    const tones = ["#4A84E8", "#F7C948", "#E2453F", "#49B36B", "#F4F6FA", "#B8A2EC", "#FF7A3D", "#7CC4A4"];
    const cols = variant === "deck" ? 5 : 4;
    const size = variant === "deck" ? 31 : 40;
    const x0 = 120 - (cols * (size + 7) - 7) / 2;
    return (
      <g transform="rotate(-10 120 120)">
        {variant === "deck" && (
          <>
            <rect x="20" y="58" width="216" height="142" rx="18" fill={SHADOW} />
            <rect x="12" y="48" width="216" height="142" rx="18" fill={body} />
          </>
        )}
        {Array.from({ length: cols * 3 }, (_, i) => {
          const tone = variant === "deck" ? tones[(i * 3) % 8] : i % 5 === 0 ? accent : i % 2 ? light(body, 0.1) : body;
          const x = x0 + (i % cols) * (size + 7);
          const y = 119 - (3 * (size + 7) - 7) / 2 + Math.floor(i / cols) * (size + 7);
          return (
            <g key={i}>
              <rect x={x} y={y} width={size} height={size} rx="7" fill={dark(tone, 0.35)} />
              <rect x={x + 3} y={y + 2} width={size - 6} height={size - 8} rx="5" fill={tone} />
            </g>
          );
        })}
      </g>
    );
  }
  return (
    <g transform="rotate(-8 120 120)">
      <path d="M66 72C90 64 150 64 174 72C204 82 222 150 212 180C204 200 180 190 162 160H78C60 190 36 200 28 180C18 150 36 82 66 72Z" fill={SHADOW} transform="translate(8 10)" />
      <path d="M66 72C90 64 150 64 174 72C204 82 222 150 212 180C204 200 180 190 162 160H78C60 190 36 200 28 180C18 150 36 82 66 72Z" fill={body} />
      <path d="M74 88V116M60 102H88" stroke={light(body, 0.4)} strokeWidth="11" strokeLinecap="round" />
      <circle cx="166" cy="88" r="6.5" fill="#F7C948" />
      <circle cx="166" cy="116" r="6.5" fill="#49B36B" />
      <circle cx="152" cy="102" r="6.5" fill="#4A84E8" />
      <circle cx="180" cy="102" r="6.5" fill="#E2453F" />
      <circle cx="98" cy="138" r="14" fill={dark(body, 0.5)} />
      <circle cx="142" cy="138" r="14" fill={dark(body, 0.5)} />
      <rect x="108" y="84" width="24" height="10" rx="5" fill={accent} />
    </g>
  );
}

const DRAW: Record<ArtKind, (look: ArtLook) => React.ReactNode> = {
  mouse: Mouse,
  keyboard: Keyboard,
  headset: Headset,
  chair: Chair,
  desk: Desk,
  controller: Accessory,
};

export function ProductArt({
  kind,
  look,
  size,
}: {
  kind: ArtKind;
  look?: Partial<ArtLook>;
  size?: number;
}) {
  const draw = DRAW[kind];
  if (!draw) return null;
  return (
    <svg
      className="art"
      viewBox="0 0 240 240"
      aria-hidden="true"
      style={size ? { width: size, height: size } : undefined}
    >
      {draw({ ...defaultLook(kind), ...look })}
    </svg>
  );
}

/** The product's photo if one is uploaded, otherwise its illustration. */
export function ProductPicture({
  product,
  options,
}: {
  product: Product;
  options?: Record<string, string>;
}) {
  return product.imageUrl ? (
    <img className="photo" src={product.imageUrl} alt={product.fullName} loading="lazy" />
  ) : (
    <ProductArt kind={product.art} look={lookFor(product, options)} />
  );
}
