// All the drawings around the pages. They are only decoration, so screen readers skip them

const BUBBLE = "M50 6a44 44 0 0 1 0 88H12a6 6 0 0 1-6-6V50A44 44 0 0 1 50 6z";
const FACE =
  "M29 52a3 3 0 0 0-3 3 24 24 0 0 0 48 0 3 3 0 0 0-3-3zM35 28a6 6 0 0 0 0 12 6 6 0 0 0 0-12zM65 28a6 6 0 0 0 0 12 6 6 0 0 0 0-12z";
const STAR = "M0-14 4-4 14 0 4 4 0 14-4 4-14 0-4-4z";
const HEART = "M0 12C-22-2-12-18 0-8 12-18 22-2 0 12z";

const INK = "#1c1a14";

// The logo character in any color
const Buddy = ({ color, transform }) => (
  <g transform={transform}>
    <path d={BUBBLE} fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d={FACE} fill={INK} />
  </g>
);

// One graffiti letter: a dark line, a color line above it, then a small shine
const Letter = ({ d, color, transform }) => (
  <g transform={transform} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth="27" transform="translate(4 5)" />
    <path d={d} stroke={INK} strokeWidth="25" />
    <path d={d} stroke={color} strokeWidth="15" />
    <path d={d} stroke="#fff" strokeWidth="2.5" strokeOpacity="0.75" transform="translate(-3 -3)" />
  </g>
);

const P = "M0 84V0h16a24 24 0 0 1 0 48H0";

// The painted wall on the right side
export const GraffitiWall = () => (
  <svg className="graffiti" viewBox="0 0 280 320" aria-hidden="true">
    <defs>
      <pattern id="bricks" width="56" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 1h56M0 21h56M14 1v20M42 21v20" stroke="#f5b30f" strokeWidth="2" fill="none" />
      </pattern>
    </defs>
    <rect width="280" height="320" fill="#ffc42e" />
    <rect width="280" height="320" fill="url(#bricks)" />

    {/* Spray paint behind the letters, with drips */}
    <g fill="#fff3d1">
      <path d="M22 84C40 34 96 52 138 38s110-8 122 40-8 92-62 92-70 22-122 14S8 128 22 84z" />
      <path d="M62 170h9v38a4.500 4.500 0 0 1-9 0zM150 160h8v30a4 4 0 0 1-8 0zM214 150h9v46a4.500 4.500 0 0 1-9 0z" />
      <circle cx="20" cy="56" r="5" />
      <circle cx="34" cy="42" r="3" />
      <circle cx="262" cy="178" r="5" />
      <circle cx="248" cy="192" r="3" />
    </g>

    <g transform="translate(34 78) rotate(-6) scale(0.95)">
      <Letter d="M0 0l22 38L44 0M22 38v46" color="#ff9d8a" />
      <Letter d="M0 84 24 0l24 84M9 56h30" color="#8fd9b6" transform="translate(55 6)" />
      <Letter d={P} color="#93c5fd" transform="translate(128 0)" />
      <Letter d={P} color="#d3b4f5" transform="translate(184 8)" />
    </g>

    {/* Crown */}
    <path
      d="M46 48 40 20l15 11 9-19 11 18 14-13-3 28z"
      fill="#fff"
      stroke={INK}
      strokeWidth="4"
      strokeLinejoin="round"
    />

    <Buddy color="#93c5fd" transform="translate(16 226) rotate(-8 50 50) scale(0.8)" />
    <Buddy color="#fff" transform="translate(94 208) scale(1.05)" />
    <Buddy color="#ff9d8a" transform="translate(196 236) rotate(9 50 50) scale(0.72)" />

    <path d={HEART} fill="#d92c46" transform="translate(238 216) rotate(14)" />
    <path d={STAR} fill={INK} transform="translate(82 214)" />
    <path d={STAR} fill={INK} transform="translate(250 26) scale(0.8)" />
  </svg>
);

// The friends under the side menu
export const Crew = () => (
  <svg className="crew" viewBox="0 0 260 190" aria-hidden="true">
    <path d="M18 14h72a14 14 0 0 1 14 14v14a14 14 0 0 1-14 14H40L24 70V56h-6A14 14 0 0 1 4 42V28a14 14 0 0 1 14-14z" fill="var(--surface)" stroke="var(--doodle)" strokeWidth="3" strokeLinejoin="round" />
    <g fill="var(--doodle)">
      <circle cx="36" cy="35" r="5" />
      <circle cx="54" cy="35" r="5" />
      <circle cx="72" cy="35" r="5" />
    </g>
    <path d={HEART} fill="var(--heart)" transform="translate(226 44) rotate(12) scale(1.2)" />
    <path d={STAR} fill="var(--accent)" transform="translate(136 28)" />
    <Buddy color="#8fd9b6" transform="translate(4 98) rotate(-6 50 50) scale(0.86)" />
    <Buddy color="#d3b4f5" transform="translate(166 92) rotate(8 50 50) scale(0.9)" />
    <Buddy color="#ffc42e" transform="translate(70 64) scale(1.2)" />
  </svg>
);

// Line drawings in the empty space beside the posts, on wide screens only
export const BackgroundDoodles = () => (
  <div className="doodles" aria-hidden="true">
    {["left", "right"].map((side) => (
      <svg key={side} className={side} viewBox="0 0 160 800">
        <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(40 40) rotate(-10 50 50) scale(0.8)">
            <path d={BUBBLE} />
            <path d="M32 40v2M66 40v2M32 60q18 18 36 0" />
          </g>
          <path d="M20 210q15-24 30 0t30 0 30 0 30 0" />
          <path d={HEART} transform="translate(104 290) rotate(14) scale(1.7)" />
          <path d="M44 350 34 410M68 350 58 410M26 368h54M22 392h54" />
          <path d={STAR} transform="translate(118 462) scale(1.7)" />
          <path d="M60 560a18 18 0 1 1 18-18 32 32 0 1 1-32-32" />
          <path d="M96 610h36a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-6v14l-16-14H96a12 12 0 0 1-12-12v-16a12 12 0 0 1 12-12z" />
          <path d="M24 740 44 700l20 40 20-40 20 40" />
        </g>
      </svg>
    ))}
  </div>
);
