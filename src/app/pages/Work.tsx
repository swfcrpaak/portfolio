import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router";
import lightUpImg from "../../imports/light-up.jpg";
import gerImg from "../../imports/site_plan.final.jpg";
import pocheImg from "../../imports/carved.png";
import atlasImg from "../../imports/poche-atlas.png";
import sectionImg from "../../imports/section-tile.jpg";
import seeingImg from "../../imports/seeing-machines.jpg";
import practiceImg from "../../imports/practice-greenhouse.jpg";

type Cat = "Research" | "Installation" | "Architecture";
type Vec3 = [number, number, number];

type Project = {
  title: string;
  cat: Cat;
  year: string;
  pos: Vec3;
  href: string;
  internal?: boolean;
  linkLabel: string;
  img?: string;
  alt?: string;
  note?: string;
  natural?: boolean;
  img2?: string;
  alt2?: string;
  cap: string;
};

const PROJECTS: Project[] = [
  {
    title: "Plant–Human Touch",
    cat: "Research",
    year: "2026–",
    pos: [-0.62, -0.52, 0.28],
    href: "/project/touch",
    internal: true,
    linkLabel: "Open project →",
    cap: "Research and data visualization on plant–human touch and interaction, comparing plant electrical responses with human surface EMG. Visiting Researcher, Creative Intelligence Lab, Barcelona Supercomputing Center.",
  },
  {
    title: "Seeing Machines",
    cat: "Research",
    year: "2026",
    pos: [-0.72, 0.1, -0.34],
    href: "https://swfcrpaak.github.io/seeing-machines-final",
    linkLabel: "Case study ↗",
    img: seeingImg,
    alt: "Six photos retrieved for the query: an aquarium hall, a framed pet picture, two park scenes, a hedgehog on a computer screen, and a hen with chicks",
    natural: true,
    note: "Query: “a live animal in its natural habitat”, caption route. The system’s answer was the hedgehog, a picture on a computer screen.",
    cap: "Multimodal retrieval study over a fauna and flora archive, comparing SigLIP image embeddings with caption-based VLM retrieval. How do machines treat living subjects versus taxidermy, prints and paintings? TH Nürnberg.",
  },
  {
    title: "Poché Atlas",
    cat: "Research",
    year: "2026–",
    pos: [-0.18, 0.46, -0.56],
    href: "https://swfcrpaak.github.io/poche-atlas/",
    linkLabel: "Open atlas ↗",
    img: atlasImg,
    alt: "Poché Atlas: 3D point cloud of plans on black, with a preview card for the Sapienza plan",
    img2: pocheImg,
    alt2: "Poché plan collage arranged from carved to assembled and habitable to inhabitable",
    cap: "A 3D latent-space atlas of black-and-white poché plans from real buildings, carrying my thesis on poché into machine learning.",
  },
  {
    title: "Light Up",
    cat: "Installation",
    year: "2026",
    pos: [0.56, -0.49, 0.18],
    href: "https://lightupmcbw.wixsite.com/light-up",
    linkLabel: "Project site ↗",
    img: lightUpImg,
    alt: "Light strings image used for Light Up",
    cap: "Winner, Munich Creative Business Week pop-up, Königsplatz, Munich. An interactive, sensor-driven installation by a 17-person team; I built the overall light sculpture and visualization prototypes.",
  },
  {
    title: "Tracing Community in Ger Settlement",
    cat: "Installation",
    year: "2021",
    pos: [0.32, 0.06, 0.66],
    href: "https://www.dropbox.com/scl/fi/7dotg3vj44rx2r353ikfz/TRACING-COMMUNITY-IN-GER-SETTLEMENTS-IN-ULAANBAATAR.pdf?rlkey=rqgflsth6ai0osynvwolfcdok&st=7ztb8icm&dl=0",
    linkLabel: "Research PDF ↗",
    img: gerImg,
    alt: "Site plan of a ger settlement in Ulaanbaatar",
    cap: "Benjamin Menschel Fellowship research on urban infrastructure, water access and migration in the ger settlements of Ulaanbaatar, Mongolia, shown as an installation at 41 Cooper Gallery, New York.",
  },
  {
    title: "Poché in the Library",
    cat: "Architecture",
    year: "2021",
    pos: [0.08, 0.67, 0.12],
    href: "/project/3",
    internal: true,
    linkLabel: "Open thesis →",
    img: sectionImg,
    alt: "Section through Bryant Park, the underground stacks and the New York Public Library",
    cap: "B.Arch thesis redefining poché through mechanized storage and retrieval in the New York Public Library and its Milstein stacks under Bryant Park.",
  },
  {
    title: "Architecture practice",
    cat: "Architecture",
    year: "2022–2025",
    pos: [0.42, 0.82, -0.22],
    href: "https://www.dropbox.com/scl/fi/i3thi0g559cckgze10zg5/PORTFOLIO_2026_MJP.pdf?rlkey=5e5n5cu7ruxdf65sxro9xdmnd&st=kih2l125&dl=0",
    linkLabel: "Portfolio PDF ↗",
    img: practiceImg,
    note: "Rooftop greenhouse. Own model, AI-assisted render.",
    alt: "Rendering of a rooftop greenhouse with planting beds and an outdoor seating area",
    cap: "Project Designer at Superstructures, New York: Revit and Rhino models and drawing sets for restoration projects. Architectural Designer at GKV Architects: feasibility and massing for a 520,000 SF office repositioning.",
  },
];

const FILTERS: Array<"All" | Cat> = ["All", "Research", "Installation", "Architecture"];
const AXIS_LABELS: Array<[Vec3, string]> = [
  [[1.15, 0, 0], "matter"],
  [[-1.15, 0, 0], "data"],
  [[0, -1.15, 0], "body"],
  [[0, 1.15, 0], "building"],
  [[0, 0, 1.15], "place"],
  [[0, 0, -1.15], "archive"],
];
const D = 4;
const PITCH = -0.28;

// Deterministic point cloud: a cluster around each project plus loose background points.
function makeCloud() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const gauss = () => {
    let u = 0;
    while (u === 0) u = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
  };
  const cloud: Array<{ p: Vec3; cat: Cat | null }> = [];
  PROJECTS.forEach((pr) => {
    for (let i = 0; i < 22; i++) {
      cloud.push({ p: [pr.pos[0] + gauss() * 0.15, pr.pos[1] + gauss() * 0.15, pr.pos[2] + gauss() * 0.15], cat: pr.cat });
    }
  });
  for (let i = 0; i < 60; i++) {
    const a = rnd() * Math.PI * 2;
    const b = Math.acos(2 * rnd() - 1);
    const r = 0.95 * Math.cbrt(rnd());
    cloud.push({ p: [r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)], cat: null });
  }
  return cloud;
}

function Marker({ cat, size, selected }: { cat: Cat; size: number; selected: boolean }) {
  const round = cat === "Research" || cat === "Installation";
  const filled = cat !== "Installation";
  return (
    <span
      className={`shrink-0 border-[1.5px] border-foreground box-border ${filled ? "bg-foreground" : "bg-background"}`}
      style={{
        width: size,
        height: size,
        borderRadius: round ? "50%" : 0,
        boxShadow: selected ? "0 0 0 4px var(--background), 0 0 0 6px #1D4ED8" : undefined,
      }}
    />
  );
}

export function Work() {
  const cloud = useMemo(makeCloud, []);
  const [view, setView] = useState({ yaw: 0.5, pitch: PITCH });
  const [sel, setSel] = useState(0);
  const [filter, setFilter] = useState<"All" | Cat>("All");
  const [dragging, setDragging] = useState(false);
  const [narrow, setNarrow] = useState(false);

  const viewRef = useRef(view);
  viewRef.current = view;
  const auto = useRef(true);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const target = useRef<{ yaw: number; pitch: number } | null>(null);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) auto.current = false;
    let raf = 0;
    let last = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (drag.current || t - last < 33) return;
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      const { yaw, pitch } = viewRef.current;
      const tg = target.current;
      if (tg) {
        const k = Math.min(1, dt * 4);
        const dy = tg.yaw - yaw;
        if (Math.abs(dy) < 0.003 && Math.abs(tg.pitch - pitch) < 0.003) {
          target.current = null;
          setView({ yaw: tg.yaw, pitch: tg.pitch });
        } else {
          setView({ yaw: yaw + dy * k, pitch: pitch + (tg.pitch - pitch) * k });
        }
      } else if (auto.current) {
        setView({ yaw: yaw + dt * 0.12, pitch });
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Turn the space so the chosen project faces the viewer.
  const select = (i: number) => {
    const [x, , z] = PROJECTS[i].pos;
    const { yaw } = viewRef.current;
    let d = Math.atan2(x, z) + Math.PI - yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    target.current = { yaw: yaw + d, pitch: PITCH };
    auto.current = false;
    setSel(i);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    drag.current = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch };
    auto.current = false;
    target.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    setView({
      yaw: d.yaw + (e.clientX - d.x) * 0.006,
      pitch: Math.max(-1, Math.min(1, d.pitch + (e.clientY - d.y) * 0.004)),
    });
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
  const proj = (v: Vec3) => {
    const x1 = v[0] * cy - v[2] * sy;
    const z1 = v[0] * sy + v[2] * cy;
    const y2 = v[1] * cp - z1 * sp;
    const z2 = v[1] * sp + z1 * cp;
    const s = D / (D + z2);
    // On phones the cloud is drawn smaller and shifted left so labels stay on screen.
    return narrow
      ? { x: 42 + x1 * s * 26, y: 50 + y2 * s * 34, z: z2, s }
      : { x: 50 + x1 * s * 34, y: 50 + y2 * s * 38, z: z2, s };
  };
  const on = (c: Cat | null) => filter === "All" || c === filter;
  const axis = (v: Vec3) => {
    const a = proj(v);
    const b = proj([-v[0], -v[1], -v[2]]);
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  };
  const axes = [axis([1.05, 0, 0]), axis([0, 1.05, 0]), axis([0, 0, 1.05])];
  const pickFilter = (f: "All" | Cat) => {
    setFilter(f);
    if (f !== "All" && PROJECTS[sel].cat !== f) {
      const j = PROJECTS.findIndex((p) => p.cat === f);
      if (j >= 0) select(j);
    }
  };
  const P = PROJECTS[sel];
  const n = PROJECTS.length;

  return (
    <div className="flex flex-wrap">
      {/* Latent space */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative overflow-hidden select-none touch-none flex-[999_1_640px] min-w-0 h-[calc(100vh-69px)] min-h-[520px] max-h-[900px]"
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
          {axes.map((a, i) => (
            <line
              key={i}
              {...a}
              stroke="currentColor"
              strokeOpacity={0.22}
              strokeWidth={1}
              strokeDasharray={i === 2 ? "3 4" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {AXIS_LABELS.map(([v, text]) => {
          const q = proj(v);
          return (
            <span
              key={text}
              aria-hidden="true"
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap font-mono text-xs uppercase tracking-wider text-muted-foreground"
              style={{ left: `${q.x}%`, top: `${q.y}%`, opacity: Math.max(0.45, Math.min(1, q.s - 0.1)) }}
            >
              {text}
            </span>
          );
        })}

        {cloud.map((d, i) => {
          const q = proj(d.p);
          const o = Math.max(0.12, Math.min(0.75, 0.15 + (q.s - 0.75) * 0.9)) * ((d.cat ? on(d.cat) : filter === "All") ? 1 : 0.3);
          const s = 1.6 + (q.s - 0.75) * 3.2;
          return (
            <span
              key={i}
              aria-hidden="true"
              className="absolute rounded-full bg-foreground -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ left: `${q.x}%`, top: `${q.y}%`, width: s, height: s, opacity: o }}
            />
          );
        })}

        {PROJECTS.map((p, i) => {
          const q = proj(p.pos);
          const isSel = i === sel;
          return (
            <button
              key={p.title}
              type="button"
              onClick={() => select(i)}
              aria-pressed={isSel}
              aria-label={`${p.title}, ${p.cat}, ${p.year}`}
              className="absolute flex items-center gap-2.5 min-h-11 px-1.5 bg-transparent border-0 cursor-pointer text-foreground focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
              style={{
                left: `${q.x}%`,
                top: `${q.y}%`,
                transform: "translate(-14px, -50%)",
                zIndex: isSel ? 2500 : Math.round(1000 - q.z * 400),
                opacity: on(p.cat) ? 1 : 0.28,
              }}
            >
              <Marker cat={p.cat} size={Math.round(9 + (q.s - 1) * 8)} selected={isSel} />
              <span
                className="whitespace-nowrap bg-background/85 px-1.5 py-0.5"
                style={{ fontSize: narrow ? 12 : Math.max(12, Math.min(17, 13.5 + (q.s - 1) * 9)), fontWeight: isSel ? 600 : 500 }}
              >
                {p.title}
              </span>
            </button>
          );
        })}

        <div role="group" aria-label="Filter by thread" className="absolute top-5 left-6 right-6 z-[3000] flex flex-wrap items-center gap-2 pointer-events-none">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => pickFilter(f)}
              aria-pressed={filter === f}
              className={`pointer-events-auto min-h-11 px-4 rounded-full border border-foreground text-sm cursor-pointer ${
                filter === f ? "bg-foreground text-background" : "bg-background text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="absolute left-6 bottom-5 z-[3000] flex flex-col gap-2.5 pointer-events-none max-w-[520px]">
          <div className="flex flex-wrap gap-[18px] text-[13px]">
            {(["Research", "Installation", "Architecture"] as Cat[]).map((c) => (
              <span key={c} className="inline-flex items-center gap-2">
                <Marker cat={c} size={10} selected={false} />
                {c}
              </span>
            ))}
          </div>
          <p className="m-0 text-[13px] leading-normal text-muted-foreground">
            Drag to rotate. Positions are placed by hand along three curatorial axes, not computed by a model.
          </p>
        </div>
      </div>

      {/* Selected project */}
      <aside
        aria-label="Selected project"
        className="flex-[1_1_340px] min-w-0 md:h-[calc(100vh-69px)] md:min-h-[560px] md:max-h-[900px] md:overflow-y-auto border-t md:border-t-0 md:border-l border-border px-6 md:px-8 py-7 flex flex-col gap-[18px]"
      >
        <p className="m-0 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {String(sel + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {P.cat} · {P.year}
        </p>
        <h2 className="m-0 text-[28px] leading-tight tracking-tight">{P.title}</h2>
        {P.img ? (
          <figure className="m-0 flex flex-col gap-2">
            <img src={P.img} alt={P.alt ?? ""} className={`w-full block bg-muted ${P.natural ? "h-auto" : "aspect-[4/3] object-cover"}`} />
            {P.note && <figcaption className="text-[13px] leading-normal text-muted-foreground">{P.note}</figcaption>}
          </figure>
        ) : (
          <div className="w-full aspect-[4/3] border border-dashed border-border flex items-center justify-center text-[13px] text-muted-foreground">
            Image to come
          </div>
        )}
        <p className="m-0 leading-relaxed">{P.cap}</p>
        <div className="flex flex-wrap items-center gap-2.5">
          {P.internal ? (
            <Link to={P.href} className="inline-flex items-center min-h-11 px-[18px] bg-foreground text-background no-underline">
              {P.linkLabel}
            </Link>
          ) : (
            <a
              href={P.href}
              target={P.href.startsWith("http") ? "_blank" : undefined}
              rel={P.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center min-h-11 px-[18px] bg-foreground text-background no-underline"
            >
              {P.linkLabel}
            </a>
          )}
          <button type="button" onClick={() => select((sel - 1 + n) % n)} aria-label="Previous project" className="min-w-11 min-h-11 border border-foreground bg-transparent cursor-pointer">
            ←
          </button>
          <button type="button" onClick={() => select((sel + 1) % n)} aria-label="Next project" className="min-w-11 min-h-11 border border-foreground bg-transparent cursor-pointer">
            →
          </button>
        </div>
        {P.img2 && <img src={P.img2} alt={P.alt2 ?? ""} className="w-full aspect-square object-cover block bg-muted" />}
        <nav aria-label="All projects" className="mt-2 border-t border-border pt-3.5 flex flex-col">
          {PROJECTS.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => select(i)}
              aria-current={i === sel ? "true" : undefined}
              className="flex items-baseline gap-3 text-left min-h-10 py-1.5 bg-transparent border-0 border-b border-border cursor-pointer"
              style={{ fontWeight: i === sel ? 600 : 400, opacity: on(p.cat) ? 1 : 0.4 }}
            >
              <span className="w-6 shrink-0 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">{p.title}</span>
              <span className="font-mono text-xs uppercase text-muted-foreground">{p.cat}</span>
            </button>
          ))}
        </nav>
      </aside>
    </div>
  );
}
