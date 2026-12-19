import { Link } from "react-router";

const METHOD = [
  ["01 · Record", "Plant touch sessions", "Electrical recordings of a ZZ plant (Zamioculcas zamiifolia) touched by hand, with and without gloves."],
  ["02 · Isolate", "Spike template bank", "I hand-pick action-potential spikes to build a bank of templates for matched filtering, which feeds a colleague’s parametric model of the response."],
  ["03 · Compare", "Human surface EMG", "Human signals from Delsys Trigno sensors and the public NinaPro DB3 dataset, plotted in the same style as a reference sundew conduction recording."],
];

function Slot({ label, ratio = "aspect-[3/2]" }: { label: string; ratio?: string }) {
  // Replace with <img src={...} /> once the image is imported into src/imports.
  return <div className={`w-full ${ratio} bg-muted flex items-center justify-center text-sm text-muted-foreground`}>{label}</div>;
}

export function ProjectTouch() {
  return (
    <div className="max-w-[1280px] mx-auto px-8 md:px-12 py-20">
      <Link to="/" className="text-sm hover:opacity-60 transition-opacity">← All projects</Link>

      <section className="pt-12 pb-14">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-6">Research thread 01 · Touch &amp; signal</p>
        <h1 className="text-4xl md:text-6xl leading-[1.08] tracking-tight max-w-[980px]">Embodied Geographies: plant and human touch</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-10 border-t border-border pt-6">
          <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Years</p><p>2026 – ongoing</p></div>
          <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Context</p><p className="leading-normal">Creative Intelligence Lab, Barcelona Supercomputing Center</p></div>
          <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1.5">My role</p><p className="leading-normal">Visiting Researcher: recording, signal processing, data visualization</p></div>
          <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1.5">With</p><p className="leading-normal">
            Tomas Andrade, Barcelona Supercomputing Center
            <br />
            <a href="https://sanjasikoparija.com/" target="_blank" rel="noopener noreferrer" className="underline">
              Sanja Sikoparija ↗
            </a>
            , RegioGro
          </p></div>
        </div>
      </section>

      <Slot label="ZZ plant with electrodes during a touch recording" ratio="aspect-[21/9]" />

      <section className="grid grid-cols-1 md:grid-cols-4 gap-12 py-20">
        <h2 className="text-2xl tracking-tight">Question</h2>
        <div className="md:col-span-3 flex flex-col gap-5 text-lg leading-relaxed">
          <p>What is touch, if we stop assuming it needs skin and nerves? Plants respond electrically to being touched; so do human muscles. I wanted to put the two recordings side by side and see what is shared and what is not.</p>
          <p>The working answer so far: the responses are qualitatively alike, a stimulus followed by spike-like events, but they unfold on very different time scales. That gap in time is where the artistic question sits.</p>
        </div>
      </section>

      <section className="border-t border-foreground pt-10 pb-20">
        <h2 className="text-2xl tracking-tight mb-10">Method</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {METHOD.map(([label, title, text]) => (
            <div key={label} className="border-t-2 border-[#1D4ED8] pt-5 flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
              <span className="text-xl">{title}</span>
              <span className="leading-relaxed text-muted-foreground">{text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
        <figure className="flex flex-col gap-3">
          <Slot label="Plant response plot" />
          <figcaption className="text-sm text-muted-foreground">Plant: response to touch, with and without gloves. [ADD TIME SCALE]</figcaption>
        </figure>
        <figure className="flex flex-col gap-3">
          <Slot label="Human sEMG plot" />
          <figcaption className="text-sm text-muted-foreground">Human: surface EMG, same plotting style. [ADD TIME SCALE]</figcaption>
        </figure>
      </section>

      <section className="border-t border-foreground pt-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        <h2 className="text-2xl tracking-tight">Where it goes next</h2>
        <div className="md:col-span-3 flex flex-col gap-5 leading-relaxed text-muted-foreground">
          <p>The data work is the ground, not the piece. Next I want to give the project a clearer artistic intention by reading touch from philosophy and the humanities, alongside the signal work, and to test how plant signals sound when passed through a voice and latent-space model.</p>
          <p>An art paper building on the team’s earlier installation work is in preparation.</p>
        </div>
      </section>
    </div>
  );
}
