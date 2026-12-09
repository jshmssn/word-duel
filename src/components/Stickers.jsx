import { useId } from "react";
import { playStickerSound } from "../stickerSounds.js";

/**
 * Cozy coastal sticker kit.
 *
 * Every sticker is a self-contained die-cut vinyl SVG: a thick white outer
 * stroke is generated with an SVG filter, so the artwork stays crisp at any
 * size without external assets. Stickers are decorative by default and never
 * intercept pointer events or screen readers.
 */

function Sticker({ children, viewBox = "0 0 140 140", className = "", title, ...rest }) {
  const rawId = useId();
  const filterId = `diecut-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      className={`ocean-sticker ${className}`.trim()}
      viewBox={viewBox}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="3.4" result="outline" />
          <feFlood floodColor="#FFFFFF" result="white" />
          <feComposite in="white" in2="outline" operator="in" result="dieCut" />
          <feMerge>
            <feMergeNode in="dieCut" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>{children}</g>
    </svg>
  );
}

export function TurtleSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-turtle ${className}`.trim()} viewBox="0 0 160 132" title={title} {...rest}>
      <ellipse cx="38" cy="100" rx="17" ry="10" fill="#34D399" transform="rotate(-24 38 100)" />
      <ellipse cx="98" cy="104" rx="15" ry="9" fill="#34D399" transform="rotate(18 98 104)" />
      <path d="M32 66C18 54 10 60 12 74c2 12 12 17 22 12Z" fill="#6EE7B7" />
      <path d="M100 50c14-10 24-4 23 9-1 12-11 17-21 13Z" fill="#6EE7B7" />
      <ellipse cx="66" cy="76" rx="48" ry="38" fill="#34D399" />
      <ellipse cx="66" cy="74" rx="41" ry="31" fill="#6EE7B7" />
      <path d="M66 46l15 11-6 18H57l-6-18Z" fill="#A7F3D0" />
      <path d="M42 66l12 9-5 14-13-4Z" fill="#A7F3D0" />
      <path d="M90 65l-11 10 5 14 13-5Z" fill="#A7F3D0" />
      <path d="M64 76l11 8-4 13H58l-4-13Z" fill="#34D399" />
      <circle cx="47" cy="58" r="3.2" fill="#34D399" opacity=".65" />
      <circle cx="85" cy="90" r="3.6" fill="#34D399" opacity=".55" />
      <path d="M112 42c8-4 14 1 15 8 1 9-6 15-14 13-8-2-11-16-1-21Z" fill="#6EE7B7" />
      <circle cx="119" cy="47" r="2.7" fill="#0C4A6E" />
      <circle cx="118.2" cy="46.2" r=".9" fill="#FFFFFF" />
      <path d="M120 55q4 4 8 0" fill="none" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="113" cy="54" rx="4" ry="2.4" fill="#FDA4AF" opacity=".9" />
      <circle cx="139" cy="24" r="5.5" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
      <circle cx="147" cy="13" r="3.4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
      <path d="M30 30c4-6 11-8 17-5" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    </Sticker>
  );
}

export function OctopusSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-octopus ${className}`.trim()} viewBox="0 0 150 150" title={title} {...rest}>
      <path d="M40 82c-2 20-20 22-18 38 2 11 20 11 20 0" fill="none" stroke="#FB7185" strokeWidth="12" strokeLinecap="round" />
      <path d="M55 92c0 18-14 24-12 36 2 10 18 9 18-2" fill="none" stroke="#FB7185" strokeWidth="12" strokeLinecap="round" />
      <path d="M72 96c0 18 12 22 10 34-2 10-18 8-18-3" fill="none" stroke="#FB7185" strokeWidth="12" strokeLinecap="round" />
      <path d="M88 92c2 18 16 22 14 34-2 10-18 9-18-2" fill="none" stroke="#FB7185" strokeWidth="12" strokeLinecap="round" />
      <path d="M103 84c4 18 22 20 20 36-2 11-20 11-20 0" fill="none" stroke="#FB7185" strokeWidth="12" strokeLinecap="round" />
      <path d="M34 65c0-34 17-51 41-51s41 17 41 51c0 23-16 34-41 34S34 88 34 65Z" fill="#FDA4AF" />
      <path d="M44 50c1-20 13-30 31-30 20 0 31 11 32 27-12-9-25-12-38-12-10 0-18 5-25 15Z" fill="#FECDD3" />
      <circle cx="56" cy="61" r="9.5" fill="#FFFFFF" />
      <circle cx="94" cy="61" r="9.5" fill="#FFFFFF" />
      <circle cx="57.5" cy="63" r="4.6" fill="#0C4A6E" />
      <circle cx="92.5" cy="63" r="4.6" fill="#0C4A6E" />
      <circle cx="59" cy="61.3" r="1.5" fill="#FFFFFF" />
      <circle cx="94" cy="61.3" r="1.5" fill="#FFFFFF" />
      <path d="M67 78q8 7 16 0" fill="none" stroke="#0C4A6E" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="44" cy="76" rx="7" ry="4" fill="#FB7185" opacity=".38" />
      <ellipse cx="106" cy="76" rx="7" ry="4" fill="#FB7185" opacity=".38" />
      <circle cx="48" cy="38" r="2.8" fill="#FB7185" opacity=".45" />
      <circle cx="72" cy="30" r="1.8" fill="#FB7185" opacity=".35" />
      <circle cx="99" cy="40" r="2.2" fill="#FB7185" opacity=".4" />
      <circle cx="24" cy="52" r="4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
      <circle cx="17" cy="40" r="2.6" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
    </Sticker>
  );
}

export function StarfishSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-starfish ${className}`.trim()} viewBox="0 0 110 110" title={title} {...rest}>
      <path d="M55 10c6 17 9 23 12 26 4 3 9 3 27 4-14 11-18 15-19 20-1 4 1 10 8 26-16-8-22-10-27-9-5 1-9 5-23 15 4-17 4-24 1-29-3-4-8-7-24-14 17-3 24-4 28-8 3-3 6-9 17-31Z" fill="#FDBA74" stroke="#FB923C" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="48" cy="51" r="2.6" fill="#9A3412" /><circle cx="63" cy="51" r="2.6" fill="#9A3412" />
      <path d="M48 61q8 7 15 0" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="40" cy="58" rx="4" ry="2.2" fill="#FB7185" opacity=".5" />
      <ellipse cx="71" cy="58" rx="4" ry="2.2" fill="#FB7185" opacity=".5" />
      <circle cx="54" cy="36" r="2" fill="#FDBA74" stroke="#FB923C" strokeWidth="1.4" />
      <circle cx="72" cy="70" r="2" fill="#FDBA74" stroke="#FB923C" strokeWidth="1.4" />
    </Sticker>
  );
}

export function ShellSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-shell ${className}`.trim()} viewBox="0 0 110 100" title={title} {...rest}>
      <path d="M14 76c0-34 19-60 41-60s41 26 41 60c0 8-6 13-14 13H28c-8 0-14-5-14-13Z" fill="#FECDD3" stroke="#FDA4AF" strokeWidth="4" strokeLinejoin="round" />
      <path d="M55 18v69M35 23c-4 20-5 44-4 62M75 23c4 20 5 44 4 62M20 36c-1 16 0 33 3 48M90 36c1 16 0 33-3 48" fill="none" stroke="#FB7185" strokeWidth="2.6" strokeLinecap="round" opacity=".65" />
      <path d="M36 84h38l-6 10H42Z" fill="#FDA4AF" />
      <circle cx="55" cy="9" r="3.2" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
    </Sticker>
  );
}

export function CloudSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-cloud ${className}`.trim()} viewBox="0 0 140 90" title={title} {...rest}>
      <path d="M32 72c-14 0-22-9-22-21s9-21 22-21c3-15 15-22 28-22 14 0 24 7 28 20 15-2 26 7 26 22 0 13-9 22-25 22Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="54" cy="45" r="2.6" fill="#0C4A6E" /><circle cx="72" cy="45" r="2.6" fill="#0C4A6E" />
      <path d="M55 54q8 7 16 0" fill="none" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="46" cy="51" rx="4.2" ry="2.4" fill="#FDA4AF" opacity=".7" />
      <ellipse cx="82" cy="51" rx="4.2" ry="2.4" fill="#FDA4AF" opacity=".7" />
    </Sticker>
  );
}

export function BubbleSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-bubbles ${className}`.trim()} viewBox="0 0 100 120" title={title} {...rest}>
      <circle cx="38" cy="92" r="19" fill="#E0F2FE" fillOpacity=".9" stroke="#7DD3FC" strokeWidth="4" />
      <circle cx="66" cy="58" r="13" fill="#F0F9FF" fillOpacity=".9" stroke="#BAE6FD" strokeWidth="4" />
      <circle cx="32" cy="46" r="9" fill="#F0F9FF" fillOpacity=".9" stroke="#BAE6FD" strokeWidth="3.4" />
      <circle cx="62" cy="20" r="6" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="3" />
      <path d="M28 86q6-6 12 0" fill="none" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M31 38q4-4 8 0" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
    </Sticker>
  );
}

export function WaveDivider({ className = "" }) {
  return (
    <svg className={`ocean-wave ${className}`.trim()} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 38c90-26 180-26 270 0s180 26 270 0 180-26 270 0 180 26 270 0 180-26 120 0v60H0Z" fill="#BAE6FD" opacity=".55" />
      <path d="M0 44c90-22 180-22 270 0s180 22 270 0 180-22 270 0 180 22 270 0 180-22 120 0v60H0Z" fill="#E0F2FE" />
    </svg>
  );
}

export function OceanStickerBadge({ icon = "turtle", children, className = "" }) {
  const Icon = icon === "octopus" ? OctopusSticker : icon === "starfish" ? StarfishSticker : icon === "shell" ? ShellSticker : TurtleSticker;
  return (
    <span className={`ocean-sticker-badge ${className}`.trim()}>
      <Icon className="ocean-sticker-badge-icon" />
      <span>{children}</span>
    </span>
  );
}

export function BubbleLoader({ label = "Loading", compact = false }) {
  return (
    <span className={`ocean-loader ${compact ? "is-compact" : ""}`.trim()} role="presentation" aria-hidden="true">
      <span className="ocean-loader-bubbles">
        <i /><i /><i />
      </span>
      <TurtleSticker className="ocean-loader-turtle" />
      {label ? <span className="ocean-loader-label">{label}</span> : null}
    </span>
  );
}

const BACKDROP_STARS = Array.from({ length: 20 }, (_, index) => ({
  left: (index * 37 + 9) % 94,
  top: (index * 53 + 7) % 58,
  size: 1.4 + (index % 3) * 0.9,
  delay: (index % 8) * 0.42,
}));

export function OceanAmbient() {
  return (
    <div className="ocean-ambient" aria-hidden="true">
      <span className="ocean-ambient-sun" />
      <span className="ocean-ambient-moon" />
      <div className="ocean-ambient-stars">
        {BACKDROP_STARS.map((star, index) => (
          <i
            key={index}
            className="ocean-ambient-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>
      <CloudSticker className="ocean-ambient-cloud cloud-a" />
      <CloudSticker className="ocean-ambient-cloud cloud-b" />
      <BubbleSticker className="ocean-ambient-bubbles bubbles-a" />
      <StarfishSticker className="ocean-ambient-star star-a" />
      <ShellSticker className="ocean-ambient-shell shell-a" />
      <OctopusSticker className="ocean-ambient-octopus octopus-a" />
      <svg className="ocean-ambient-gulls" viewBox="0 0 240 90" aria-hidden="true" focusable="false">
        <path d="M8 43c10-12 20-12 30 0M38 43c10-12 20-12 30 0" />
        <path d="M112 24c7-8 14-8 21 0M133 24c7-8 14-8 21 0" />
        <path d="M190 58c6-7 12-7 18 0M208 58c6-7 12-7 18 0" />
      </svg>
      <svg className="ocean-ambient-horizon" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="horizon-wave horizon-wave-far" d="M0 138c170-26 300 24 470 0s310-24 480 0 300 24 490 0v122H0Z" />
        <path className="horizon-wave horizon-wave-near" d="M0 184c180-26 310 20 480-2s300-24 470 0 300 20 490-4v82H0Z" />
        <g className="horizon-boat" transform="translate(1256 80)">
          <path d="M0 34h64l-10 14H10Z" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 32V-16" stroke="#0C4A6E" strokeWidth="3" strokeLinecap="round" />
          <path d="M27-13 6 20h21Z" fill="#FEF3C7" stroke="#0C4A6E" strokeWidth="2" strokeLinejoin="round" />
          <path d="M33-13 58 20H33Z" fill="#FDA4AF" stroke="#0C4A6E" strokeWidth="2" strokeLinejoin="round" />
          <path d="M30-16 43-21 36-8Z" fill="#0EA5E9" />
          <path d="M-6 52c12-6 24-6 36 0M32 58c12-5 24-5 36 0" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

/* ─── More of the tide ──────────────────────────────────────────────────── */

export function SeahorseSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-seahorse ${className}`.trim()} viewBox="0 0 120 150" title={title} {...rest}>
      <path d="M46 42C30 56 38 78 54 82c14 4 10 22-4 28-12 5-10 18 4 18 12 0 20-10 18-24" fill="none" stroke="#6EE7B7" strokeWidth="16" strokeLinecap="round" />
      <path d="M38 56C22 48 18 62 28 70c8 6 16 4 20-4Z" fill="#FDA4AF" />
      <path d="M70 38c10-8 18-2 17 9-1 9-8 14-16 11Z" fill="#6EE7B7" />
      <path d="M63 30c-3-12-14-16-20-8" fill="none" stroke="#34D399" strokeWidth="7" strokeLinecap="round" />
      <path d="M49 32c0-12 12-20 22-14 8 5 12 15 9 24" fill="#6EE7B7" />
      <path d="M78 40l14 4-12 8Z" fill="#34D399" />
      <circle cx="68" cy="30" r="3.2" fill="#0C4A6E" />
      <circle cx="69" cy="29" r="1" fill="#FFFFFF" />
      <path d="M59 46q5 4 9-1" fill="none" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="58" cy="40" rx="4" ry="2.4" fill="#FDA4AF" />
      <path d="M44 70q10 3 18 0M46 82q8 2 14-1M48 94q6 1 10-2" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <circle cx="98" cy="22" r="4.5" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
      <circle cx="106" cy="12" r="2.8" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
    </Sticker>
  );
}

export function CrabSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-crab ${className}`.trim()} viewBox="0 0 150 120" title={title} {...rest}>
      <path d="M36 72 16 64M34 82 12 82M34 92 14 100M114 72l20-8M116 82h22M116 92l20 8" fill="none" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
      <path d="M28 56c-14-4-22 4-18 15 4 10 16 9 20-2Z" fill="#FDA4AF" />
      <path d="M122 56c14-4 22 4 18 15-4 10-16 9-20-2Z" fill="#FDA4AF" />
      <ellipse cx="75" cy="78" rx="43" ry="32" fill="#FB7185" />
      <ellipse cx="75" cy="72" rx="35" ry="24" fill="#FDA4AF" />
      <path d="M75 48v-8" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
      <path d="M57 42v-8M93 42v-8" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
      <circle cx="57" cy="30" r="8" fill="#FFFFFF" /><circle cx="93" cy="30" r="8" fill="#FFFFFF" />
      <circle cx="58" cy="31" r="3.4" fill="#0C4A6E" /><circle cx="92" cy="31" r="3.4" fill="#0C4A6E" />
      <circle cx="59" cy="30" r="1" fill="#FFFFFF" /><circle cx="93" cy="30" r="1" fill="#FFFFFF" />
      <path d="M67 76q8 6 16 0" fill="none" stroke="#0C4A6E" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="48" cy="72" rx="6" ry="3.5" fill="#FB7185" opacity=".38" />
      <ellipse cx="102" cy="72" rx="6" ry="3.5" fill="#FB7185" opacity=".38" />
      <circle cx="66" cy="88" r="2.4" fill="#FB7185" opacity=".5" />
      <circle cx="86" cy="90" r="3" fill="#FB7185" opacity=".4" />
    </Sticker>
  );
}

export function WhaleSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-whale ${className}`.trim()} viewBox="0 0 170 110" title={title} {...rest}>
      <path d="M22 76c-12 2-16-10-8-18 6-6 16-4 19 4-3 6-6 12-11 14Z" fill="#38BDF8" />
      <path d="M24 70c-4 14 8 20 17 13" fill="#38BDF8" />
      <path d="M36 46c10-24 48-32 82-18 24 10 28 32 12 46-16 15-52 14-78 0-13-8-20-17-16-28Z" fill="#38BDF8" />
      <path d="M61 83c18 8 44 9 62 1-4 10-19 17-36 17-14 0-25-6-26-18Z" fill="#BAE6FD" />
      <path d="M87 41c5-8 12-8 16-1 3 6 1 13-5 18Z" fill="#0284C7" />
      <path d="M44 73c-10 2-16-2-20-8 8-1 14 1 18 5Z" fill="#7DD3FC" />
      <circle cx="125" cy="56" r="3.4" fill="#0C4A6E" />
      <circle cx="126" cy="55" r="1.1" fill="#FFFFFF" />
      <path d="M132 68q8 5 14-2" fill="none" stroke="#0C4A6E" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="134" cy="62" rx="5" ry="3" fill="#FDA4AF" opacity=".55" />
      <path d="M84 24c0-10 6-16 12-16M92 25c2-8 7-12 12-12" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
      <circle cx="99" cy="7" r="3" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
      <circle cx="107" cy="14" r="2.2" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.6" />
    </Sticker>
  );
}

export function DolphinSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-dolphin ${className}`.trim()} viewBox="0 0 160 120" title={title} {...rest}>
      <path d="M20 70c-10 2-14-8-7-14 5-5 13-3 16 4-2 4-5 8-9 10Z" fill="#38BDF8" />
      <path d="M30 58c8-22 34-34 64-30 26 4 44 22 42 40-2 17-20 27-46 25-30-2-54-14-60-35Z" fill="#38BDF8" />
      <path d="M78 33c2-16 12-22 22-18-2 8-8 15-18 20Z" fill="#0284C7" />
      <path d="M60 74c10 4 22 6 34 5-4 10-15 16-27 13-6-2-9-9-7-18Z" fill="#BAE6FD" />
      <path d="M52 40c8-18 20-22 28-13-6 10-16 18-28 20Z" fill="#7DD3FC" />
      <circle cx="113" cy="55" r="3.4" fill="#0C4A6E" />
      <circle cx="114" cy="54" r="1.1" fill="#FFFFFF" />
      <path d="M128 66q8 5 13-2" fill="none" stroke="#0C4A6E" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="121" cy="61" rx="4.5" ry="2.7" fill="#FDA4AF" opacity=".55" />
      <path d="M136 50c4-2 8-2 12 0" fill="none" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" />
      <circle cx="140" cy="36" r="4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
      <circle cx="148" cy="27" r="2.4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.6" />
    </Sticker>
  );
}

export function JellyfishSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-jellyfish ${className}`.trim()} viewBox="0 0 130 150" title={title} {...rest}>
      <path d="M34 58c-2-24 12-37 31-37s33 13 31 37c-1 11-6 18-15 21H49c-9-3-14-10-15-21Z" fill="#C4B5FD" />
      <path d="M42 46c2-18 12-25 23-25 13 0 22 8 23 23-10-6-31-7-46 2Z" fill="#DDD6FE" />
      <path d="M46 78c-7 16 8 18 2 32-4 10-12 12-12 20M64 79c-4 18 8 20 2 34-3 9-8 15-6 24M82 78c7 16-8 18-2 32 4 10 12 12 12 20M34 78c-4 14 4 18 0 29" fill="none" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      <circle cx="54" cy="48" r="3.2" fill="#0C4A6E" /><circle cx="78" cy="48" r="3.2" fill="#0C4A6E" />
      <circle cx="55" cy="47" r="1" fill="#FFFFFF" /><circle cx="79" cy="47" r="1" fill="#FFFFFF" />
      <path d="M61 58q6 5 12 0" fill="none" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="45" cy="55" rx="4" ry="2.4" fill="#FB7185" opacity=".45" />
      <ellipse cx="88" cy="55" rx="4" ry="2.4" fill="#FB7185" opacity=".45" />
      <circle cx="110" cy="30" r="4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
      <circle cx="118" cy="20" r="2.4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.6" />
    </Sticker>
  );
}

export function PufferSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-puffer ${className}`.trim()} viewBox="0 0 150 140" title={title} {...rest}>
      <g fill="#5EEAD4" stroke="#34D399" strokeWidth="3" strokeLinecap="round">
        <path d="M75 10v14M75 116v14M31 24l10 10M119 24l-10 10M18 70h14M118 70h14M31 116l10-10M119 116l-10-10" />
      </g>
      <circle cx="75" cy="70" r="48" fill="#6EE7B7" />
      <circle cx="75" cy="70" r="41" fill="#A7F3D0" />
      <path d="M40 92c-10 2-16-4-14-12 2-7 10-9 16-4Z" fill="#34D399" />
      <path d="M110 92c10 2 16-4 14-12-2-7-10-9-16-4Z" fill="#34D399" />
      <circle cx="59" cy="62" r="9" fill="#FFFFFF" /><circle cx="92" cy="62" r="9" fill="#FFFFFF" />
      <circle cx="61" cy="63" r="4" fill="#0C4A6E" /><circle cx="90" cy="63" r="4" fill="#0C4A6E" />
      <circle cx="62" cy="61.5" r="1.2" fill="#FFFFFF" /><circle cx="91" cy="61.5" r="1.2" fill="#FFFFFF" />
      <path d="M67 79q8 8 16 0" fill="none" stroke="#0C4A6E" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="49" cy="74" rx="6" ry="3.4" fill="#FB7185" opacity=".4" />
      <ellipse cx="102" cy="74" rx="6" ry="3.4" fill="#FB7185" opacity=".4" />
      <circle cx="50" cy="92" r="3" fill="#34D399" opacity=".5" />
      <circle cx="99" cy="94" r="2.2" fill="#34D399" opacity=".5" />
    </Sticker>
  );
}

export function ClownfishSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-clownfish ${className}`.trim()} viewBox="0 0 150 100" title={title} {...rest}>
      <path d="M25 50c-9-10-18-10-22-2 4 9 13 14 22 12Z" fill="#FB923C" />
      <path d="M28 50c8-22 34-32 58-26 22 6 36 18 38 26-2 8-16 20-38 26-24 6-50-4-58-26Z" fill="#FB923C" />
      <path d="M76 28c-5 12-5 32 0 44M100 26c-4 13-4 34 0 48" fill="none" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M76 28c-5 12-5 32 0 44M100 26c-4 13-4 34 0 48" fill="none" stroke="#0C4A6E" strokeWidth="2" opacity=".35" />
      <path d="M70 27c-10-9-22-9-26 2 8 5 18 6 26 2ZM70 73c-10 9-22 9-26-2 8-5 18-6 26-2Z" fill="#FB923C" />
      <circle cx="115" cy="45" r="3.4" fill="#0C4A6E" /><circle cx="116" cy="44" r="1.1" fill="#FFFFFF" />
      <path d="M120 58q7 4 12-2" fill="none" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="112" cy="54" rx="4" ry="2.4" fill="#FB7185" opacity=".45" />
      <path d="M44 50c4-6 10-9 16-9" fill="none" stroke="#FDBA74" strokeWidth="3" strokeLinecap="round" />
    </Sticker>
  );
}

export function StingraySticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-stingray ${className}`.trim()} viewBox="0 0 170 110" title={title} {...rest}>
      <path d="M86 82c10 10 24 14 34 10M86 82c-4 12-2 20 4 26" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 54c14-24 40-36 62-36 26 0 50 14 58 34-10 20-32 32-60 32-26 0-44-12-60-30Z" fill="#7DD3FC" />
      <path d="M43 56c16-14 36-21 55-21 18 0 34 7 44 19-10 13-27 20-46 20-20 0-38-7-53-18Z" fill="#BAE6FD" opacity=".7" />
      <circle cx="73" cy="38" r="3.4" fill="#0C4A6E" /><circle cx="103" cy="38" r="3.4" fill="#0C4A6E" />
      <circle cx="74" cy="37" r="1.1" fill="#FFFFFF" /><circle cx="104" cy="37" r="1.1" fill="#FFFFFF" />
      <path d="M84 48q5 4 10 0" fill="none" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="66" cy="50" r="2.2" fill="#0284C7" opacity=".4" />
      <circle cx="111" cy="50" r="2.8" fill="#0284C7" opacity=".35" />
      <circle cx="58" cy="22" r="4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
      <circle cx="48" cy="14" r="2.4" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.6" />
    </Sticker>
  );
}

export function FrogSticker({ className = "", title, ...rest }) {
  return (
    <Sticker className={`sticker-frog ${className}`.trim()} viewBox="0 0 150 120" title={title} {...rest}>
      <path d="M34 88c-14 6-20 18-10 24 8 5 18-1 20-10M116 88c14 6 20 18 10 24-8 5-18-1-20-10" fill="#4ADE80" />
      <ellipse cx="75" cy="80" rx="48" ry="32" fill="#4ADE80" />
      <ellipse cx="75" cy="86" rx="30" ry="20" fill="#BBF7D0" />
      <circle cx="50" cy="44" r="18" fill="#4ADE80" /><circle cx="100" cy="44" r="18" fill="#4ADE80" />
      <circle cx="50" cy="42" r="13" fill="#FFFFFF" /><circle cx="100" cy="42" r="13" fill="#FFFFFF" />
      <circle cx="53" cy="45" r="6" fill="#0C4A6E" /><circle cx="97" cy="45" r="6" fill="#0C4A6E" />
      <circle cx="55" cy="43" r="2" fill="#FFFFFF" /><circle cx="99" cy="43" r="2" fill="#FFFFFF" />
      <path d="M63 72q12 10 24 0" fill="none" stroke="#0C4A6E" strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="44" cy="68" rx="7" ry="4" fill="#FB7185" opacity=".45" />
      <ellipse cx="106" cy="68" rx="7" ry="4" fill="#FB7185" opacity=".45" />
      <circle cx="42" cy="80" r="3" fill="#22C55E" opacity=".45" />
      <circle cx="108" cy="82" r="2.4" fill="#22C55E" opacity=".45" />
      <circle cx="75" cy="60" r="2" fill="#22C55E" opacity=".35" />
    </Sticker>
  );
}

/* ─── Tap-to-hear stickers ──────────────────────────────────────────────── */

export function TappableSticker({ children, label, sound = "turtle", className = "", ...rest }) {
  const handleTap = (event) => {
    const button = event.currentTarget;
    const art = button.querySelector(".ocean-sticker");
    const ring = button.querySelector(".sticker-tap-ring");
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (!reduceMotion && art?.animate) {
      art.animate(
        [
          { transform: "translateY(0) scale(1) rotate(0deg)", offset: 0 },
          { transform: "translateY(-9px) scale(1.12) rotate(-4deg)", offset: 0.32 },
          { transform: "translateY(2px) scale(0.96) rotate(3deg)", offset: 0.66 },
          { transform: "translateY(0) scale(1) rotate(0deg)", offset: 1 },
        ],
        { duration: 560, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }

    if (!reduceMotion && ring?.animate) {
      ring.animate(
        [
          { transform: "scale(0.7)", opacity: 0.65 },
          { transform: "scale(1.55)", opacity: 0 },
        ],
        { duration: 620, easing: "ease-out" },
      );
    }

    playStickerSound(sound);
  };

  return (
    <button
      type="button"
      className={`sticker-tap ${className}`.trim()}
      aria-label={label}
      {...rest}
      onClick={handleTap}
    >
      {children}
      <span className="sticker-tap-ring" aria-hidden="true" />
    </button>
  );
}

export const STICKER_FRIENDS = [
  { id: "turtle", name: "Turtle", sound: "turtle", Icon: TurtleSticker },
  { id: "octopus", name: "Octopus", sound: "octopus", Icon: OctopusSticker },
  { id: "frog", name: "Frog", sound: "frog", Icon: FrogSticker },
  { id: "seahorse", name: "Seahorse", sound: "seahorse", Icon: SeahorseSticker },
  { id: "crab", name: "Crab", sound: "crab", Icon: CrabSticker },
  { id: "whale", name: "Whale", sound: "whale", Icon: WhaleSticker },
  { id: "dolphin", name: "Dolphin", sound: "dolphin", Icon: DolphinSticker },
  { id: "jellyfish", name: "Jelly", sound: "jellyfish", Icon: JellyfishSticker },
  { id: "puffer", name: "Puffer", sound: "puffer", Icon: PufferSticker },
  { id: "clownfish", name: "Clownfish", sound: "clownfish", Icon: ClownfishSticker },
  { id: "stingray", name: "Stingray", sound: "stingray", Icon: StingraySticker },
  { id: "starfish", name: "Starfish", sound: "starfish", Icon: StarfishSticker },
  { id: "shell", name: "Shell", sound: "shell", Icon: ShellSticker },
  { id: "cloud", name: "Cloud", sound: "cloud", Icon: CloudSticker },
];

export function StickerParade({ className = "" }) {
  return (
    <section className={`sticker-parade ${className}`.trim()} aria-labelledby="sticker-parade-title">
      <div className="sticker-parade-copy">
        <span className="sticker-parade-kicker">THE STICKER TIDE</span>
        <h2 id="sticker-parade-title">Tap a friend.</h2>
        <p>Sound on for a tiny ocean hello.</p>
      </div>
      <div className="sticker-parade-row">
        {STICKER_FRIENDS.map(({ id, name, sound, Icon }, index) => (
          <TappableSticker
            key={id}
            className={`parade-sticker parade-${id}`}
            label={`Tap the ${name} sticker`}
            sound={sound}
            style={{ "--sticker-index": index }}
          >
            <Icon />
            <span className="parade-sticker-name">{name}</span>
          </TappableSticker>
        ))}
      </div>
    </section>
  );
}
