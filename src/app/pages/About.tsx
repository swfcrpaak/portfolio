const EMAIL = "park9@alumni.cooper.edu";

export function About() {
  return (
    <div className="max-w-[820px] mx-auto px-8 py-24">
      <h1 className="sr-only">About</h1>

      <div className="flex flex-col gap-5 text-lg leading-relaxed">
        <p>
          Min Jeong is a designer and researcher in applied AI, working at the intersection of urbanism, speculative design and technology. Her work explores new materialism and AI, with a focus on social and ecological futures.
        </p>
        <p>
          Trained as an architect, she uses machine learning to look at materials, buildings and living things. Recent projects compare touch in plants and humans, map architectural plans in a latent space, and test how AI tells living animals from pictures of them.
        </p>
        <p>
          She is a master’s student at TH Nürnberg and a visiting researcher at the Creative Intelligence Lab, Barcelona Supercomputing Center. She holds a Bachelor of Architecture with a minor in literature from The Cooper Union, and is a DAAD scholar and Benjamin Menschel Fellow. She has also worked as an architectural and exhibition designer.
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
