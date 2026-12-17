'use client';
// components/SunriseBackdrop.jsx
// Warm, amber-led, scroll-reactive backdrops for Maktub Engineering.
// Palette follows the site: amber #d4891a (light) / #fbbf24 (dark), charcoal #141c18.
//
// Variants:
//   dawn      slashed sun rising over M-shaped peaks
//   blade     the Maktub mark, large and slowly turning
//   embers    warm glow with drifting embers
//   sunrise   slashed sun with pulse rings (for dark sections)
//   steel     I-beams and welding sparks
//   solar     solar panel rows toward a glowing horizon
//   skyline   a crane and city that draw themselves as you scroll
//   slashes   a field of logo-style light blades
//
// Props: variant, fade ("none"|"left"|"right"|"bottom"), tone ("adaptive"|"dark"),
//        intensity (number, 1 = default; 0.6 = quieter, 1.4 = bolder), className.
// Parent section must be `relative overflow-hidden`; content needs `relative z-10`.

import { useEffect, useRef } from 'react';

const INK = 'text-[#141c18] dark:text-white';

/* ---------- Shared styles ---------- */
const CSS = `
@keyframes sb-breathe{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.04);opacity:1}}
@keyframes sb-float{0%{transform:translate3d(0,0,0);opacity:0}20%{opacity:1}100%{transform:translate3d(var(--dx,20px),-150px,0);opacity:0}}
@keyframes sb-spin{to{transform:rotate(360deg)}}
@keyframes sb-spark{0%{transform:rotate(var(--ang)) translateY(0);opacity:0}4%{opacity:1}38%,100%{transform:rotate(var(--ang)) translateY(calc(var(--dist) * -1));opacity:0}}
@keyframes sb-swing{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.sb-breathe{animation:sb-breathe 10s ease-in-out infinite}
.sb-float{animation:sb-float var(--dur,12s) ease-in infinite;animation-delay:var(--del,0s)}
.sb-spin{animation:sb-spin 360s linear infinite}
.sb-spark{opacity:0;transform-origin:50% 100%;animation:sb-spark var(--dur,4s) ease-out infinite;animation-delay:var(--del,0s)}
.sb-swing{animation:sb-swing 7s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.sb-breathe,.sb-float,.sb-spin,.sb-spark,.sb-swing{animation:none}}
`;

// Colors come from CSS variables so light/dark follow the site's amber values.
const A = (a) => `rgb(var(--a) / calc(var(--k) * ${a}))`;
const AH = (a) => `rgb(var(--ah) / calc(var(--k) * ${a}))`;
const GLOW = `radial-gradient(circle, ${AH(0.38)} 0%, ${A(0.24)} 30%, ${A(0.08)} 55%, transparent 70%)`;
const DISC = 'linear-gradient(180deg, rgb(var(--ah)) 0%, rgb(var(--a)) 100%)';
const SLASH = 'linear-gradient(112deg, #000 0 46.5%, transparent 46.5% 51.5%, #000 51.5% 100%)';
const RAYS = `repeating-conic-gradient(from 0deg, ${A(0.1)} 0deg 3deg, transparent 3deg 11deg)`;
const RAY_MASK = 'radial-gradient(circle, #000 0%, transparent 62%)';

const MASKS = {
    none: 'none',
    left: 'linear-gradient(to right, transparent 0%, #000 55%)',
    right: 'linear-gradient(to left, transparent 0%, #000 55%)',
    bottom: 'linear-gradient(to top, transparent 0%, #000 55%)',
};

/* ---------- Parallax layer ---------- */
// --p: -1 (section entering) → 0 (centered) → +1 (leaving)
function Layer({ x = 0, y = 0, r = 0, s = 1, center = false, base = '', className = '', style, children }) {
    return (
        <div
            className={className}
            style={{
                ...style,
                transform: `${center ? 'translate(-50%, -50%) ' : ''}${base} translate3d(calc(var(--p) * ${x}px), calc(var(--p) * ${y}px), 0) rotate(calc(var(--p) * ${r}deg)) scale(${s})`,
                willChange: 'transform',
            }}
        >
            {children}
        </div>
    );
}

/* ---------- Sun: rays + glow + slashed disc ---------- */
function Sun({ size = 520 }) {
    const at = 'absolute left-0 top-0';
    return (
        <>
            <Layer center r={20} className={at} style={{ width: size * 3.4, height: size * 3.4 }}>
                <div className="sb-spin h-full w-full" style={{ background: RAYS, maskImage: RAY_MASK, WebkitMaskImage: RAY_MASK }} />
            </Layer>
            <Layer center className={at} style={{ width: size * 2.1, height: size * 2.1 }}>
                <div className="sb-breathe h-full w-full rounded-full" style={{ background: GLOW }} />
            </Layer>
            <Layer center className={at} style={{ width: size, height: size }}>
                <div
                    className="h-full w-full rounded-full"
                    style={{ background: DISC, opacity: 'calc(var(--k) * .22)', maskImage: SLASH, WebkitMaskImage: SLASH }}
                />
            </Layer>
        </>
    );
}

/* ---------- M-shaped mountain layers ---------- */
const PEAKS = [
    'M0 300V190L130 110 250 180 410 50 560 165 700 95 860 205 1010 85 1170 175 1330 60 1470 150 1600 100V300Z',
    'M0 300V230L170 150 300 215 470 110 620 200 790 130 950 230 1120 140 1280 220 1440 120 1600 190V300Z',
    'M0 300V260L120 215 240 250 420 170 560 240 700 150 800 235 900 150 1040 240 1200 190 1360 250 1500 200 1600 240V300Z',
];

function Peaks({ ink }) {
    const spec = [
        { d: PEAKS[0], y: 30, o: 0.04 },
        { d: PEAKS[1], y: 0, o: 0.06 },
        { d: PEAKS[2], y: -30, o: 0.09 },
    ];
    return spec.map((p, i) => (
        <Layer key={i} y={p.y} className="absolute inset-x-0 bottom-0 h-[34%]">
            <svg viewBox="0 0 1600 300" preserveAspectRatio="none" className={`h-full w-full ${ink}`} style={{ opacity: `calc(var(--k) * ${p.o})` }}>
                <path d={p.d} fill="currentColor" />
            </svg>
        </Layer>
    ));
}

/* ---------- Embers ---------- */
const EMBERS = Array.from({ length: 14 }, (_, i) => ({
    l: (i * 37 + 11) % 100,
    t: (i * 53 + 29) % 100,
    s: 3 + ((i * 7) % 4) * 2,
    dur: 11 + ((i * 5) % 7),
    del: -((i * 13) % 12),
    dx: (i % 2 ? 1 : -1) * (10 + ((i * 3) % 30)),
    par: 30 + ((i * 17) % 100),
}));

function Embers({ count = 14 }) {
    return (
        <div style={{ opacity: 0.6 }}>
            {EMBERS.slice(0, count).map((e, i) => (
                <Layer key={i} y={-e.par} className="absolute" style={{ left: `${e.l}%`, top: `${e.t}%` }}>
                    <span
                        className="sb-float block rounded-full"
                        style={{
                            width: e.s, height: e.s, background: 'rgb(var(--a))',
                            boxShadow: `0 0 12px 3px ${A(0.45)}`,
                            '--dur': `${e.dur}s`, '--del': `${e.del}s`, '--dx': `${e.dx}px`,
                        }}
                    />
                </Layer>
            ))}
        </div>
    );
}

/* ---------- The Maktub mark, traced from the logo ---------- */
const MARK = {
    left: "M109.9 -5.0L92.2 -3.2L78.5 0.2L62.2 6.5L55.3 10.1L49.4 13.6L36.9 22.8L31.0 28.1L22.9 36.9L16.1 45.6L12.0 52.0L4.5 66.7L1.3 74.8L-1.7 85.2L-3.8 96.1L-4.6 103.8L-4.8 105.4L-5.0 114.3L-5.0 115.6L-4.2 126.4L-3.1 134.1L1.0 150.2L6.2 163.1L14.1 177.4L19.4 184.8L21.6 187.6L26.9 183.4C26.9 183.4 28.2 172.0 28.9 167.5C29.5 163.0 29.5 162.5 30.9 156.5C32.2 150.5 34.7 139.2 36.9 131.2C39.1 123.3 41.4 116.4 44.1 108.9C46.9 101.4 49.8 94.0 53.2 86.4C56.7 78.8 61.0 70.3 64.9 63.4C68.7 56.4 72.9 49.8 76.2 44.6C79.6 39.4 82.1 35.9 84.8 32.1C87.4 28.4 88.0 27.2 92.2 22.1C96.5 17.0 110.0 1.5 110.0 1.5L109.9 -5.0Z",
    right: "M126.4 -4.2C126.4 -4.2 125.0 0.8 124.4 2.9C123.7 5.0 123.8 4.1 122.4 8.4C121.0 12.6 117.8 22.4 116.1 28.5C114.4 34.6 113.3 39.9 112.2 44.8C111.2 49.6 110.0 57.8 110.0 57.8L110.6 58.1C110.6 58.1 114.6 51.8 116.9 48.9C119.1 46.0 121.6 43.2 124.2 40.6C126.9 38.0 130.6 35.1 133.0 33.2C135.4 31.4 138.8 29.6 138.8 29.6L139.8 29.9C139.8 29.9 140.4 27.4 140.0 31.2C139.6 35.1 138.0 45.3 137.5 52.9C137.0 60.4 136.9 68.9 137.1 76.6C137.3 84.4 138.1 93.1 138.8 99.2C139.4 105.4 140.2 109.5 140.9 113.5C141.6 117.5 141.5 117.8 142.9 123.2C144.2 128.7 146.6 138.6 149.0 146.1C151.4 153.6 154.1 160.8 157.2 168.2C160.4 175.7 164.3 183.7 168.1 190.6C172.0 197.6 180.3 209.9 180.3 209.9L181.0 209.4L186.8 205.1L193.5 199.3L201.1 191.5L206.2 185.4L215.3 171.8L220.5 161.7L224.0 153.0L227.1 143.2L229.8 130.1L229.9 128.9L230.1 98.5L229.9 96.9L227.2 83.2L224.9 75.7L221.2 65.9L217.0 57.3L212.7 49.9L202.4 36.0L190.8 24.3L185.3 19.8L175.1 12.7L168.7 9.0L159.6 4.6L151.0 1.3L140.6 -1.7L130.1 -3.8L126.4 -4.2Z",
    peaks: "M81.1 91.1C81.1 91.1 76.5 99.0 74.1 103.6C71.8 108.2 69.0 114.2 67.0 118.9C65.0 123.6 63.6 127.4 62.0 131.8C60.4 136.1 59.0 140.4 57.6 145.2C56.2 150.1 54.7 155.6 53.5 161.1C52.3 166.6 51.2 171.9 50.4 178.1C49.5 184.4 49.2 193.3 48.2 198.5C47.3 203.7 44.6 209.2 44.6 209.2L45.4 209.7L57.8 217.3L69.6 222.7L79.3 226.1L96.7 229.9L98.0 230.0L128.4 230.0L129.6 229.8L143.6 227.0L158.8 221.7L159.3 221.5C159.3 221.5 159.0 218.8 156.9 215.1C154.8 211.4 150.0 204.8 146.9 199.4C143.8 194.0 140.5 187.6 138.1 182.6C135.7 177.6 134.0 173.4 132.4 169.4C130.8 165.4 129.8 162.6 128.4 158.6C127.0 154.6 125.4 149.8 124.1 145.5C122.9 141.2 122.0 137.7 121.0 132.9C120.0 128.0 118.8 121.8 118.0 116.5C117.2 111.2 116.9 103.9 116.5 101.1C116.1 98.3 115.9 99.8 115.9 99.8L115.0 100.2C115.0 100.2 110.7 110.8 109.2 114.9C107.8 119.0 107.2 121.0 106.1 124.8C105.1 128.5 103.9 133.6 103.0 137.6C102.1 141.7 101.6 145.1 101.0 149.0C100.4 152.9 99.9 157.3 99.6 161.0C99.3 164.7 99.1 166.9 99.1 171.1C99.1 175.3 99.5 183.5 99.5 186.1C99.5 188.7 99.1 186.8 99.1 186.8L98.0 186.1C98.0 186.1 94.6 178.1 93.1 174.1C91.7 170.2 90.4 166.3 89.2 162.4C88.1 158.4 87.0 154.1 86.1 150.5C85.3 146.9 84.8 144.9 84.1 140.5C83.4 136.1 82.4 129.8 82.0 123.9C81.6 118.0 81.5 110.6 81.5 105.2C81.5 99.9 82.1 93.9 82.1 91.5C82.2 89.1 81.9 91.0 81.9 91.0L81.1 91.1Z",
};

function Mark() {
    return (
        <svg viewBox="0 0 226 226" className="h-full w-full">
            <defs>
                <clipPath id="sb-disc"><circle cx="113" cy="113" r="113" /></clipPath>
                <linearGradient id="sb-amber" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'rgb(var(--ah))' }} />
                    <stop offset="1" style={{ stopColor: 'rgb(var(--a))' }} />
                </linearGradient>
            </defs>
            <g clipPath="url(#sb-disc)">
                <path d={MARK.left} className="fill-[#b8741a] dark:fill-[#c28a1d]" />
                <path d={MARK.right} fill="url(#sb-amber)" />
                <path d={MARK.peaks} className="fill-[#141c18] dark:fill-[#3a3325]" />
            </g>
        </svg>
    );
}

/* ============================================================
   ORIGINAL FOUR (polished: calmer, site palette)
   ============================================================ */
function Dawn({ ink }) {
    return (
        <>
            <Layer y={-100} className="absolute bottom-0 left-1/2 h-0 w-0">
                <Sun size={520} />
            </Layer>
            <Peaks ink={ink} />
        </>
    );
}

function Blade() {
    return (
        <>
            <Layer x={110} className="absolute left-[34%] top-[-10%] h-[120%] w-[170px]">
                <div
                    className="h-full w-full"
                    style={{
                        transform: 'skewX(-16deg)',
                        background: `linear-gradient(180deg, transparent 0%, ${A(0.1)} 35%, ${AH(0.16)} 55%, transparent 100%)`,
                    }}
                />
            </Layer>
            <Layer x={-60} className="absolute left-[46%] top-[-10%] h-[120%] w-[2px]">
                <div
                    className="h-full w-full"
                    style={{ transform: 'skewX(-16deg)', background: `linear-gradient(180deg, transparent, ${A(0.35)}, transparent)` }}
                />
            </Layer>
            <Layer center r={-18} className="absolute left-[78%] top-1/2 aspect-square w-[min(120vw,1180px)]">
                <svg viewBox="0 0 100 100" className="sb-spin h-full w-full" style={{ opacity: 'calc(var(--k) * .35)' }}>
                    <circle cx="50" cy="50" r="49" fill="none" strokeWidth=".35" strokeDasharray=".4 2.2" style={{ stroke: 'rgb(var(--a))' }} />
                </svg>
            </Layer>
            <Layer center y={-40} r={10} className="absolute left-[78%] top-1/2 aspect-square w-[min(95vw,980px)]">
                <div className="h-full w-full" style={{ opacity: 'calc(var(--k) * .2)' }}>
                    <Mark />
                </div>
            </Layer>
        </>
    );
}

function EmbersVariant() {
    return (
        <>
            <Layer x={-60} y={-90} className="absolute -bottom-[30%] -left-[10%] h-[1000px] w-[1000px]">
                <div className="sb-breathe h-full w-full rounded-full" style={{ background: GLOW }} />
            </Layer>
            <Layer x={70} y={-40} className="absolute right-[5%] top-[8%] h-[420px] w-[420px]">
                <div className="h-full w-full rounded-full" style={{ background: `radial-gradient(circle, ${A(0.1)} 0%, transparent 65%)` }} />
            </Layer>
            <Embers />
        </>
    );
}

function SunriseVariant() {
    return (
        <>
            <Layer x={-30} y={-60} className="absolute right-[10%] top-1/2 h-0 w-0">
                <Sun size={460} />
                {[0, 1, 2].map((i) => (
                    <Layer key={i} center className="absolute left-0 top-0" style={{ width: 640 + i * 220, height: 640 + i * 220 }}>
                        <svg
                            viewBox="0 0 100 100"
                            className="sb-breathe h-full w-full"
                            style={{ animationDelay: `${i * -3}s`, opacity: `calc(var(--k) * ${0.16 - i * 0.04})` }}
                        >
                            <circle cx="50" cy="50" r="49" fill="none" strokeWidth=".25" style={{ stroke: 'rgb(var(--a))' }} />
                        </svg>
                    </Layer>
                ))}
            </Layer>
            <Embers count={8} />
        </>
    );
}

/* ============================================================
   NEW: STEEL & SPARKS
   ============================================================ */
const SPARKS = Array.from({ length: 22 }, (_, i) => ({
    ang: -68 + ((i * 37) % 137),
    dist: 70 + ((i * 29) % 170),
    len: 10 + ((i * 7) % 16),
    dur: 3.4 + ((i * 3) % 6) * 0.35,
    del: -((i * 0.43) % 4),
}));

function Beam({ ink }) {
    const rivets = Array.from({ length: 19 }, (_, i) => 70 + i * 70);
    return (
        <svg viewBox="0 0 1400 64" className={`h-full w-full ${ink}`} fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="1" width="1398" height="62" rx="2" />
            <path d="M0 15H1400M0 49H1400" />
            {rivets.map((x) => (
                <g key={x}>
                    <circle cx={x} cy="8" r="2.5" />
                    <circle cx={x} cy="56" r="2.5" />
                </g>
            ))}
        </svg>
    );
}

function Steel({ ink }) {
    return (
        <>
            <Layer x={-120} y={-20} base="rotate(-7deg)" className="absolute -left-[8%] top-[24%] h-16 w-[1400px]">
                <div className="h-full w-full" style={{ opacity: 'calc(var(--k) * .12)' }}><Beam ink={ink} /></div>
            </Layer>
            <Layer x={90} y={30} base="rotate(-7deg)" className="absolute -right-[22%] top-[60%] h-16 w-[1400px]">
                <div className="h-full w-full" style={{ opacity: 'calc(var(--k) * .09)' }}><Beam ink={ink} /></div>
            </Layer>

            {/* weld point */}
            <Layer y={-50} className="absolute bottom-[26%] right-[16%] h-0 w-0">
                <div
                    className="sb-breathe absolute left-0 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ background: GLOW }}
                />
                <div
                    className="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ background: 'rgb(var(--ah))', opacity: 0.7, boxShadow: `0 0 24px 8px ${AH(0.5)}` }}
                />
                {SPARKS.map((s, i) => (
                    <span
                        key={i}
                        className="sb-spark absolute left-0 top-0 block"
                        style={{
                            width: 2, height: s.len, marginLeft: -1,
                            background: 'linear-gradient(0deg, transparent, rgb(var(--ah)))',
                            '--ang': `${s.ang}deg`, '--dist': `${s.dist}px`, '--dur': `${s.dur}s`, '--del': `${s.del}s`,
                        }}
                    />
                ))}
            </Layer>
        </>
    );
}

/* ============================================================
   NEW: SOLAR FIELD
   ============================================================ */
const HZ = 500;
const yAt = (t) => HZ + 480 * Math.pow(t, 2.1);
const PANELS = (() => {
    let d = '';
    const rows = 9;
    for (let k = 0; k < rows; k++) {
        const t0 = 0.16 + (k / rows) * 0.84;
        const t1 = 0.16 + ((k + 0.78) / rows) * 0.84;
        const y0 = yAt(t0), y1 = yAt(t1);
        const s0 = (y0 - HZ) * 1.6 + 20, s1 = (y1 - HZ) * 1.6 + 20;
        const cols = Math.ceil(900 / s0) + 1;
        const g = 0.11;
        for (let j = -cols; j < cols; j++) {
            const f = (v) => v.toFixed(1);
            d += `M${f(800 + (j + g) * s0)} ${f(y0)}L${f(800 + (j + 1 - g) * s0)} ${f(y0)}L${f(800 + (j + 1 - g) * s1)} ${f(y1)}L${f(800 + (j + g) * s1)} ${f(y1)}Z`;
        }
    }
    return d;
})();

function Solar({ ink }) {
    return (
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 h-full w-full ${ink}`}>
            <defs>
                <radialGradient id="sb-sg" cx="800" cy="500" r="680" gradientUnits="userSpaceOnUse">
                    <stop offset="0" style={{ stopColor: 'rgb(var(--ah))', stopOpacity: 'calc(var(--k) * .36)' }} />
                    <stop offset=".45" style={{ stopColor: 'rgb(var(--a))', stopOpacity: 'calc(var(--k) * .13)' }} />
                    <stop offset="1" style={{ stopColor: 'rgb(var(--a))', stopOpacity: 0 }} />
                </radialGradient>
                <linearGradient id="sb-sf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'rgb(var(--ah))' }} />
                    <stop offset="1" style={{ stopColor: 'rgb(var(--a))' }} />
                </linearGradient>
                <linearGradient id="sb-hz" x1="0" y1="500" x2="0" y2="900" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#000" />
                    <stop offset=".3" stopColor="#fff" />
                </linearGradient>
                <mask id="sb-hzm"><rect width="1600" height="900" fill="url(#sb-hz)" /></mask>
                <clipPath id="sb-sky"><rect width="1600" height="500" /></clipPath>
                <mask id="sb-slash">
                    <rect width="1600" height="900" fill="#fff" />
                    <polygon points="796,330 818,330 770,520 748,520" fill="#000" />
                </mask>
                <linearGradient id="sb-glint" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: 'rgb(var(--ah))', stopOpacity: 'calc(var(--k) * .22)' }} />
                    <stop offset="1" style={{ stopColor: 'rgb(var(--a))', stopOpacity: 0 }} />
                </linearGradient>
                <path id="sb-panels" d={PANELS} />
            </defs>

            <circle cx="800" cy="500" r="680" fill="url(#sb-sg)" />

            {/* sun rises as you scroll */}
            <g clipPath="url(#sb-sky)">
                <g style={{ transform: 'translateY(calc(var(--p) * -50px))' }}>
                    <circle cx="800" cy="500" r="120" fill="url(#sb-sf)" mask="url(#sb-slash)" style={{ opacity: 'calc(var(--k) * .3)' }} />
                </g>
            </g>

            {/* panels grow toward you as you scroll */}
            <g mask="url(#sb-hzm)" style={{ transformOrigin: '800px 500px', transform: 'scale(calc(1 + var(--p) * .05))' }}>
                <use href="#sb-panels" fill="currentColor" style={{ opacity: 'calc(var(--k) * .09)' }} />
                <use href="#sb-panels" fill="none" strokeWidth="1" style={{ stroke: 'rgb(var(--a))', strokeOpacity: 'calc(var(--k) * .22)' }} />
                <polygon points="770,500 830,500 1180,900 420,900" fill="url(#sb-glint)" />
            </g>

            <path d="M0 500H1600" strokeWidth="1" style={{ stroke: 'rgb(var(--a))', strokeOpacity: 'calc(var(--k) * .3)' }} />
        </svg>
    );
}

/* ============================================================
   NEW: SKYLINE THAT BUILDS ITSELF
   ============================================================ */
const GROUND = 860;
const BUILDINGS = [[40, 120, 240], [180, 90, 360], [290, 150, 280], [470, 110, 470], [600, 130, 330], [1100, 140, 300], [1260, 110, 430], [1390, 150, 270], [1550, 90, 340]];
const WINDOWS = [];
BUILDINGS.forEach(([x, w, h], bi) => {
    for (let r = 0; r < Math.floor((h - 30) / 34); r++) {
        for (let c = 0; c < Math.floor((w - 16) / 22); c++) {
            if ((bi * 7 + r * 3 + c * 5) % 4 === 0) {
                WINDOWS.push({ x: x + 10 + c * 22, y: GROUND - h + 18 + r * 34, lit: (bi + r + c) % 3 === 0 });
            }
        }
    }
});

const MX = 960, TOP = 260;
let MAST = `M${MX - 15} ${GROUND}V${TOP}M${MX + 15} ${GROUND}V${TOP}`;
for (let y = GROUND; y > TOP + 40; y -= 60) {
    MAST += `M${MX - 15} ${y}L${MX + 15} ${y - 60}M${MX + 15} ${y}L${MX - 15} ${y - 60}`;
}
let JIB = `M700 ${TOP}H1300M700 ${TOP + 22}H1300M${MX} ${TOP - 70}V${TOP}M${MX} ${TOP - 70}L1280 ${TOP}M${MX} ${TOP - 70}L740 ${TOP}M700 ${TOP + 22}V${TOP + 62}H764V${TOP + 22}`;
for (let x = 700; x < 1300; x += 40) JIB += `M${x} ${TOP + 22}L${x + 20} ${TOP}L${x + 40} ${TOP + 22}`;
let FRAME = '';
[760, 800, 840, 880].forEach((x) => { FRAME += `M${x} ${GROUND}V${GROUND - 300}`; });
for (let y = GROUND - 50; y >= GROUND - 300; y -= 50) FRAME += `M760 ${y}H880`;
const GROUND_LINE = `M0 ${GROUND}H1600`;

const draw = (s, w) => ({
    strokeDasharray: 1,
    strokeDashoffset: `calc(1 - clamp(0, (var(--d) - ${s}) / ${w}, 1))`,
});

function Skyline({ ink }) {
    const line = { stroke: 'currentColor' };
    return (
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 h-full w-full ${ink}`} fill="none" strokeWidth="1.5">
            <defs>
                <radialGradient id="sb-kg" cx="1000" cy="560" r="620" gradientUnits="userSpaceOnUse">
                    <stop offset="0" style={{ stopColor: 'rgb(var(--ah))', stopOpacity: 'calc(var(--k) * .3)' }} />
                    <stop offset=".5" style={{ stopColor: 'rgb(var(--a))', stopOpacity: 'calc(var(--k) * .1)' }} />
                    <stop offset="1" style={{ stopColor: 'rgb(var(--a))', stopOpacity: 0 }} />
                </radialGradient>
            </defs>
            <circle cx="1000" cy="560" r="620" fill="url(#sb-kg)" />

            <g style={{ ...line, strokeOpacity: 'calc(var(--k) * .22)' }}>
                <path d={GROUND_LINE} pathLength="1" style={draw(0, 0.2)} />
                {BUILDINGS.map((b, i) => (
                    <path key={i} d={`M${b[0]} ${GROUND}V${GROUND - b[2]}H${b[0] + b[1]}V${GROUND}`} pathLength="1" style={draw(0.05 + i * 0.05, 0.35)} />
                ))}
                <path d={FRAME} pathLength="1" style={draw(0.25, 0.4)} />
                <path d={MAST} pathLength="1" style={draw(0.15, 0.35)} />
            </g>

            {/* jib follows the scroll a touch */}
            <g style={{ transformOrigin: `${MX}px ${TOP}px`, transform: 'rotate(calc(var(--p) * -2deg))' }}>
                <path d={JIB} pathLength="1" style={{ ...line, ...draw(0.4, 0.3), strokeOpacity: 'calc(var(--k) * .22)' }} />
                <g className="sb-swing" style={{ transformOrigin: `1160px ${TOP + 22}px` }}>
                    <path
                        d={`M1160 ${TOP + 22}V560M1150 560H1170L1166 572H1154ZM1110 584H1210V596H1110Z`}
                        pathLength="1"
                        style={{ stroke: 'rgb(var(--a))', ...draw(0.65, 0.2), strokeOpacity: 'calc(var(--k) * .55)' }}
                    />
                </g>
            </g>

            {/* windows come on last */}
            <g style={{ opacity: 'clamp(0, (var(--d) - .6) / .3, 1)' }} strokeWidth="0">
                {WINDOWS.map((w, i) => (
                    <rect
                        key={i}
                        x={w.x} y={w.y} width="10" height="14"
                        style={w.lit
                            ? { fill: 'rgb(var(--a))', fillOpacity: 'calc(var(--k) * .5)' }
                            : { fill: 'currentColor', fillOpacity: 'calc(var(--k) * .1)' }}
                    />
                ))}
            </g>
        </svg>
    );
}

/* ============================================================
   NEW: SLASH FIELD (logo-style light blades)
   ============================================================ */
const SLASHES = Array.from({ length: 9 }, (_, i) => ({
    left: 6 + i * 11,
    w: 60 + ((i * 37) % 90),
    h: 70 + ((i * 23) % 50),
    top: -8 + ((i * 19) % 28),
    o: 0.07 + ((i * 13) % 6) / 100,
    x: (i % 2 ? 1 : -1) * (50 + ((i * 29) % 110)),
    y: -(20 + ((i * 17) % 70)),
}));

function Slashes() {
    return (
        <>
            {SLASHES.map((b, i) => (
                <Layer key={i} x={b.x} y={b.y} className="absolute" style={{ left: `${b.left}%`, top: `${b.top}%`, width: b.w, height: `${b.h}%` }}>
                    <div
                        className="h-full w-full"
                        style={{
                            clipPath: 'polygon(30% 0, 100% 0, 18% 100%)',
                            background: `linear-gradient(180deg, ${AH(b.o * 1.6)} 0%, ${A(b.o)} 55%, transparent 100%)`,
                        }}
                    />
                </Layer>
            ))}
            <Layer x={-40} y={-30} className="absolute -bottom-[20%] left-1/2 h-[700px] w-[700px] -translate-x-1/2">
                <div className="sb-breathe h-full w-full rounded-full" style={{ background: GLOW }} />
            </Layer>
        </>
    );
}

/* ============================================================
   MAIN
   ============================================================ */
export default function SunriseBackdrop({
    variant = 'dawn',
    fade = 'none',
    tone = 'adaptive',
    intensity = 1,
    className = '',
}) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const host = el.parentElement || el;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reduce.matches) {
            el.style.setProperty('--p', '0');
            el.style.setProperty('--d', '1');
            return;
        }

        let raf = 0;
        let visible = false;
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

        const update = () => {
            raf = 0;
            const r = host.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = clamp((vh / 2 - (r.top + r.height / 2)) / ((vh + r.height) / 2), -1, 1);
            el.style.setProperty('--p', p.toFixed(4));
            el.style.setProperty('--d', clamp((p + 0.7) / 0.8, 0, 1).toFixed(4));
        };
        const onScroll = () => {
            if (!visible || raf) return;
            raf = requestAnimationFrame(update);
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                if (visible) onScroll();
            },
            { rootMargin: '100px' }
        );
        io.observe(host);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const dark = tone === 'dark';
    const ink = dark ? 'text-white' : INK;
    // amber follows the site: #d4891a in light, #fbbf24 in dark
    const palette = dark
        ? '[--a:251_191_36] [--ah:253_224_130] [--k0:1.3]'
        : '[--a:212_137_26] [--ah:245_176_65] [--k0:1] dark:[--a:251_191_36] dark:[--ah:253_224_130] dark:[--k0:1.3]';
    const mask = MASKS[fade] || MASKS.none;

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${palette} ${className}`}
            style={{ '--p': 0, '--d': 1, '--k': `calc(var(--k0) * ${intensity})`, maskImage: mask, WebkitMaskImage: mask }}
        >
            <style>{CSS}</style>
            {variant === 'dawn' && <Dawn ink={ink} />}
            {variant === 'blade' && <Blade />}
            {variant === 'embers' && <EmbersVariant />}
            {variant === 'sunrise' && <SunriseVariant />}
            {variant === 'steel' && <Steel ink={ink} />}
            {variant === 'solar' && <Solar ink={ink} />}
            {variant === 'skyline' && <Skyline ink={ink} />}
            {variant === 'slashes' && <Slashes />}
        </div>
    );
}