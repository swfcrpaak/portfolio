import { Link } from "react-router";
import { ImageWithFallback } from "../components/ImageWithFallback";
import carvedImg from "../../imports/carved.png";
import sectionImg from "../../imports/section.2.png";
import diagramImg from "../../imports/diagram_stack-01-01.png";
import gifImg from "../../imports/ezgif.com-gif-maker-3.gif";

export function Project3() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-20">
      <Link to="/" className="text-sm hover:opacity-60 transition-opacity">← All projects</Link>

      {/* Project Title at Top */}
      <div className="mt-12 mb-6">
        <h1 className="tracking-tight text-[24px]">POCHÉ IN THE LIBRARY: BETWEEN AND UNDER THE GROUND AND THE STACKS</h1>
      </div>

      {/* Metadata close to title */}
      <div className="mb-16 space-y-1 text-sm">
        <p>Architecture Thesis</p>
        <p>2021</p>
      </div>

      {/* Section Drawing - full width */}
      <div className="mb-24 space-y-3">
        <ImageWithFallback
          src={sectionImg}
          alt="Section"
          className="w-full h-auto object-cover object-left [clip-path:inset(0_15px_0_0)]"
        />
        <p className="text-sm text-muted-foreground text-left">Elevation section</p>
      </div>

      {/* Description and GIF Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 items-start">
        <div>
          <p className="leading-relaxed text-muted-foreground">This thesis redefines poché in the context of mechanized storage and automated labor in modern libraries. The term predates the Renaissance and is derived from the French word poché, meaning "pocket" or "something hollow or swollen." Therefore, the semantic scope of poché could embrace two apparently irreconcilable extremes: matter and void. By transitioning from the physical poché of walls and structures to the virtual poché of public and private spaces in libraries, new relationships between spaces and surfaces can emerge. In response to historical discussions about poché and its functions, this thesis attempts to blur the boundaries between private and public and between solid and void in the New York Public Library's Beaux-Arts main branch. These boundaries constantly shift as the library's storage, classification, and retrieval of information change. Currently, readers and books are separated by a 120-foot tunnel connecting the library to its Milstein Research Stacks under Bryant Park. A new relationship between humans and information can emerge. Freed from the gravitational pull of structure and the social implications associated with poché, how can we now understand this relationship?</p>
        </div>

        <div className="overflow-hidden">
          <ImageWithFallback src={gifImg} alt="Animation" className="w-full h-auto object-cover object-top" />
        </div>
      </div>

      {/* Carved Image and Diagram - Two Column */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 max-w-[1000px] mx-auto">
        <div className="space-y-3">
          <ImageWithFallback src={carvedImg} alt="Carved design" className="w-full h-auto object-contain scale-75 " />
          <p className="text-sm text-muted-foreground text-center">poché collage matrix on architectonics and spatial qualities</p>
        </div>
        <div className="space-y-3">
          <ImageWithFallback src={diagramImg} alt="Diagram stack" className="w-full h-auto object-contain scale-100" />
          <p className="text-sm text-muted-foreground text-center">program massing diagram</p>
        </div>
      </div>
    </div>
  );
}
