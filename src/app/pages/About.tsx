const EMAIL = "park9@alumni.cooper.edu";

export function About() {
  return (
    <div className="max-w-[820px] mx-auto px-8 py-24">
      <h1 className="text-3xl md:text-4xl leading-tight tracking-tight">
        I build tools and installations for what usually goes undrawn: the solid mass in a plan, the signal under a touch, the gaps in an archive.
      </h1>

      <div className="mt-10 flex flex-col gap-5 text-lg leading-relaxed">
        <p>
          I’m a designer and researcher working between data, spatial media and applied AI. I’m a visiting researcher at the Creative Intelligence Lab, Barcelona Supercomputing Center, and a DAAD scholar in the M.A. Design for Digital Futures at TH Nürnberg.
        </p>
        <p>
          I trained as an architect at The Cooper Union, where I was a Benjamin Menschel Fellow, and worked as a project designer at Superstructures in New York.
        </p>
      </div>

      <div id="contact" className="mt-14 border-t border-border pt-8 flex flex-col gap-3 leading-relaxed">
        <p>Open to residencies, fellowships and art–technology research.</p>
        <p>
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>
        </p>
        <p>
          <a href={`mailto:${EMAIL}?subject=CV%20request`} className="underline underline-offset-4">Complete CV by request</a>
        </p>
      </div>
    </div>
  );
}
