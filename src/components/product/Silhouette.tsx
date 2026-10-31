import type { SilhouetteKind } from "@/lib/types";

/**
 * Flat garment silhouettes drawn on a 400×440 grid. Used in place of product photography
 * until real images are added to a product.
 */
interface Shape {
  body: string;
  details: string[];
  labelY: number;
  labelSize: number;
}

const HOOD_BODY =
  "M160 60 C160 25 240 25 240 60 L244 88 C270 92 296 98 308 108 C330 160 348 240 360 318 L362 336 L326 342 L322 326 C314 270 302 210 292 170 L292 384 L288 404 L112 404 L108 384 L108 170 C98 210 86 270 78 326 L74 342 L38 336 L40 318 C52 240 70 160 92 108 C104 98 130 92 156 88 Z";
const HOOD_OPENING = "M178 66 C178 48 222 48 222 66 C222 80 212 94 200 98 C188 94 178 80 178 66 Z";
const HOOD_CUFFS = ["M41 320 L77 327", "M323 327 L359 320", "M108 384 L292 384"];

const SHAPES: Record<SilhouetteKind, Shape> = {
  hoodie: {
    body: HOOD_BODY,
    details: [
      HOOD_OPENING,
      "M192 97 L190 142",
      "M208 97 L210 142",
      "M138 296 L262 296 L276 364 L124 364 Z",
      ...HOOD_CUFFS,
    ],
    labelY: 236,
    labelSize: 18,
  },
  "zip-hoodie": {
    body: HOOD_BODY,
    details: [HOOD_OPENING, "M200 98 L200 404", "M142 300 L154 356", "M258 300 L246 356", ...HOOD_CUFFS],
    labelY: 236,
    labelSize: 18,
  },
  tee: {
    body: "M165 70 Q200 92 235 70 L300 92 L360 170 L318 200 L296 168 L296 400 L104 400 L104 168 L82 200 L40 170 L100 92 Z",
    details: ["M172 74 Q200 99 228 74", "M49 163 L87 190", "M351 163 L313 190", "M104 388 L296 388"],
    labelY: 230,
    labelSize: 18,
  },
  "long-sleeve": {
    body: "M165 70 Q200 92 235 70 L300 92 C322 150 340 250 352 360 L318 366 C308 280 300 210 296 168 L296 400 L104 400 L104 168 C100 210 92 280 82 366 L48 360 C60 250 78 150 100 92 Z",
    details: ["M172 74 Q200 99 228 74", "M54 346 L81 351", "M346 346 L319 351", "M104 388 L296 388"],
    labelY: 230,
    labelSize: 18,
  },
  jogger: {
    body: "M120 40 L280 40 L284 72 L302 378 L306 410 L224 410 L220 378 L206 150 Q200 138 194 150 L180 378 L176 410 L94 410 L98 378 L116 72 Z",
    details: [
      "M116 72 L284 72",
      "M196 44 L192 92",
      "M204 44 L208 92",
      "M134 76 L124 130",
      "M266 76 L276 130",
      "M98 378 L180 378",
      "M220 378 L302 378",
    ],
    labelY: 118,
    labelSize: 13,
  },
};

const NAMES: Record<SilhouetteKind, string> = {
  hoodie: "hoodie",
  "zip-hoodie": "zip hoodie",
  tee: "t-shirt",
  "long-sleeve": "long sleeve top",
  jogger: "joggers",
};

interface SilhouetteProps {
  kind: SilhouetteKind;
  /** Text printed across the chest, e.g. "COMING SOON". */
  label?: string;
  className?: string;
}

export function Silhouette({ kind, label, className }: SilhouetteProps) {
  const shape = SHAPES[kind];
  return (
    <svg
      viewBox="0 0 400 440"
      className={className}
      role="img"
      aria-label={`${NAMES[kind]} silhouette${label ? `, ${label.toLowerCase()}` : ""}`}
    >
      <path d={shape.body} fill="currentColor" />
      <g
        fill="none"
        stroke="var(--color-stone)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.75}
      >
        {shape.details.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {label && (
        <text
          x={200}
          y={shape.labelY}
          textAnchor="middle"
          fill="var(--color-cream)"
          fontFamily="var(--font-display)"
          fontWeight={700}
          fontSize={shape.labelSize}
          letterSpacing={shape.labelSize * 0.18}
        >
          {label}
        </text>
      )}
    </svg>
  );
}
