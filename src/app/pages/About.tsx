const EDUCATION = [
  ["2025 – now", "M.A. Design for Digital Futures, TH Nürnberg Georg Simon Ohm. Focus: generative AI, multimodal retrieval, computer vision"],
  ["2021", "B.Architecture, The Cooper Union, New York. Minor in Literature"],
];
const RESEARCH = [
  ["Current", "Visiting Researcher, Creative Intelligence Lab, Barcelona Supercomputing Center. Research and data visualization on plant–human touch and interaction"],
  ["2021", "Benjamin Menschel Fellowship, The Cooper Union. Urban infrastructure, water access and migration in the ger settlements of Ulaanbaatar, Mongolia"],
];
const PRACTICE = [
  ["2022 – 2025", "Project Designer, Superstructures, New York. Revit and Rhino models and drawing sets for restoration projects; coordination with structural, MEP and landscape consultants"],
  ["2022", "Architectural Designer, GKV Architects, New York. Feasibility studies and massing for a 520,000 SF office repositioning"],
];
const WORKS = [
  ["2026", "Light Up, Winner, Munich Creative Business Week pop-up, Königsplatz, Munich. Built the overall light sculpture and visualization prototypes in a 17-person team"],
  ["2026", "Seeing Machines: Life vs Stillness, TH Nürnberg. Multimodal retrieval study over a fauna and flora archive"],
  ["2021", "Tracing Community in Ger Settlement, 41 Cooper Gallery, New York"],
  ["2020", "Can I Bother You (film, chatbot, motion tracking); Archive of Digital Face Modeling (film), The Cooper Union"],
];
const AWARDS = [
  ["2026", "Winner, Munich Creative Business Week pop-up competition"],
  ["", "DAAD Scholarship in Art/Design"],
  ["", "Innovator Merit Scholarship, The Cooper Union"],
];
const SKILLS = [
  ["Artistic", "Interactive and sensor-based installation · exhibition design · Adobe Photoshop, Illustrator, InDesign · physical fabrication and 3D printing"],
  ["Technical", "Python · TensorFlow · Hugging Face Transformers · OpenCV · FAISS · embeddings · RAG · ComfyUI · Stable Diffusion · Raspberry Pi, sensors, LED matrices"],
  ["Spatial", "Rhino + Grasshopper · Revit · AutoCAD · Vectorworks · Blender · ArcGIS · hand drafting"],
  ["Languages", "Korean (native) · English (proficient) · German (intermediate)"],
];
const THREADS = [
  ["01 · Touch & signal", "How touch registers in a plant and in a human body", "Electrophysiology of plants beside human surface EMG: the same kind of response to a stimulus, on very different time scales."],
  ["02 · Poché & latent space", "Reading architectural mass through machine learning", "Poché, the filled-in solid of a plan, as a field: real building plans placed in a latent space and explored in 3D."],
  ["03 · Machine seeing & archives", "What retrieval systems see, and what they leave out", "Multimodal retrieval over a fauna and flora archive: SigLIP image embeddings against caption-based VLM retrieval."],
];

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">{children}</p>;
}

function Rows({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div>
      <Label>{title}</Label>
      <div className="flex flex-col gap-3.5 leading-normal">
        {rows.map(([year, text], i) => (
          <div key={i} className="flex gap-6">
            <span className="w-[104px] shrink-0 text-muted-foreground">{year}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <div className="max-w-[1280px] mx-auto px-8 md:px-12">
      {/* Statement */}
      <section className="flex flex-wrap gap-12 pt-24 pb-20">
        <div className="flex-[999_1_640px] min-w-0">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-7">
            Designer and researcher · Data, spatial media, applied AI
          </p>
          <h2 className="text-4xl md:text-5xl leading-tight tracking-tight max-w-[920px]">
            I build tools and installations for what usually goes undrawn: the solid mass in a plan, the signal under a touch, the gaps in an archive.
          </h2>
          <p className="mt-9 text-lg leading-relaxed text-muted-foreground max-w-[720px]">
            I trained as an architect at The Cooper Union and worked as a project designer at Superstructures in New York. Alongside practice I made installations, film and interactive media, including my Menschel Fellowship research shown at 41 Cooper Gallery. I’m now in the M.A. Design for Digital Futures at TH Nürnberg, focusing on generative AI, multimodal retrieval and computer vision, and a visiting researcher at the Creative Intelligence Lab, Barcelona Supercomputing Center.
          </p>
        </div>
        <dl className="flex-[1_1_260px] self-end flex flex-col gap-5 border-l border-border pl-6">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Currently</dt>
            <dd className="mt-1.5 leading-normal">Visiting Researcher, Creative Intelligence Lab, Barcelona Supercomputing Center</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Open to</dt>
            <dd className="mt-1.5 leading-normal">Residencies, fellowships, art–technology research labs</dd>
          </div>
        </dl>
      </section>

      {/* Research threads */}
      <section className="border-t border-foreground pt-10 pb-20">
        <h3 className="text-2xl tracking-tight mb-10">Research threads</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {THREADS.map(([label, title, text]) => (
            <div key={label} className="border border-border p-7 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
              <span className="text-xl leading-snug">{title}</span>
              <span className="leading-relaxed text-muted-foreground">{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-foreground pt-10 pb-20">
        <h3 className="text-2xl tracking-tight mb-10">Skills</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {SKILLS.map(([title, text]) => (
            <div key={title}>
              <Label>{title}</Label>
              <p className="leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          <span className="font-mono text-xs uppercase tracking-wider mr-3">Reading with</span>
          New materialism · Yuk Hui · Heinz von Foerster · Laura U. Marks · Lucius Burckhardt · Hugo Kükelhaus · Stan Allen
        </p>
      </section>

      {/* CV */}
      <section id="cv" className="border-t border-foreground pt-10 pb-20">
        <div className="flex flex-wrap justify-between gap-4 mb-10">
          <h3 className="text-2xl tracking-tight">CV</h3>
          <a href="mailto:park9@alumni.cooper.edu?subject=CV%20request" className="underline">
            Full CV as PDF on request
          </a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div className="flex flex-col gap-10">
            <Rows title="Education" rows={EDUCATION} />
            <Rows title="Research and residency" rows={RESEARCH} />
            <Rows title="Professional practice" rows={PRACTICE} />
          </div>
          <div className="flex flex-col gap-10">
            <Rows title="Selected works and exhibitions" rows={WORKS} />
            <Rows title="Awards" rows={AWARDS} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-foreground pt-12 pb-8 flex flex-wrap justify-between gap-8">
        <div>
          <h3 className="text-3xl leading-tight tracking-tight">Residencies, research collaborations, commissions</h3>
          <p className="mt-4 text-muted-foreground">
            Write to me at{" "}
            <a href="mailto:park9@alumni.cooper.edu" className="underline text-foreground">
              park9@alumni.cooper.edu
            </a>
          </p>
        </div>
        <div className="self-end flex flex-col gap-2.5">
          <a href="https://github.com/swfcrpaak" target="_blank" rel="noopener noreferrer" className="underline">GitHub ↗</a>
          <a href="https://swfcrpaak.github.io/poche-atlas/" target="_blank" rel="noopener noreferrer" className="underline">Poché Atlas ↗</a>
        </div>
      </section>
    </div>
  );
}
