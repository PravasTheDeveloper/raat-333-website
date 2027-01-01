import { cn } from "@/lib/utils";

/** A hazy moon that is also a clock, stopped at 3:33. Its lower edge fades into the fog. */
export function MoonGlow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={cn("block", className)} aria-hidden focusable="false">
      <defs>
        <radialGradient id="moon-halo">
          <stop offset=".5" stopColor="#b9cbe4" stopOpacity=".34" />
          <stop offset=".7" stopColor="#8fa9cc" stopOpacity=".12" />
          <stop offset="1" stopColor="#8fa9cc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moon-disc" cx="42%" cy="30%" r="76%">
          <stop offset="0" stopColor="#eef3fa" />
          <stop offset=".5" stopColor="#c3d0e3" />
          <stop offset="1" stopColor="#71859f" />
        </radialGradient>
        <radialGradient id="moon-shade">
          <stop offset="0" stopColor="#6f839f" stopOpacity=".5" />
          <stop offset="1" stopColor="#6f839f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="moon-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".3" stopColor="#fff" />
          <stop offset=".66" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="moon-mask">
          <rect width="400" height="400" fill="url(#moon-fade)" />
        </mask>
      </defs>
      <g mask="url(#moon-mask)">
        <circle cx="200" cy="200" r="200" fill="url(#moon-halo)" />
        <circle cx="200" cy="200" r="122" fill="url(#moon-disc)" />
        <ellipse cx="152" cy="164" rx="46" ry="34" fill="url(#moon-shade)" />
        <ellipse cx="238" cy="142" rx="34" ry="24" fill="url(#moon-shade)" />
        <ellipse cx="226" cy="226" rx="60" ry="42" fill="url(#moon-shade)" />
        <g stroke="#1b2a42" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="200"
              x2="200"
              y1="88"
              y2={i % 3 === 0 ? 97 : 92}
              strokeWidth="1"
              opacity=".55"
              transform={`rotate(${i * 30} 200 200)`}
            />
          ))}
          <line x1="200" y1="206" x2="200" y2="142" strokeWidth="2.6" transform="rotate(106.5 200 200)" />
          <line x1="200" y1="210" x2="200" y2="108" strokeWidth="1.5" transform="rotate(198 200 200)" />
        </g>
        <circle cx="200" cy="200" r="3.6" fill="#1b2a42" />
      </g>
    </svg>
  );
}
