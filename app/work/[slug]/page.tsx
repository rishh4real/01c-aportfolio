import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

type Project = {
  number: string;
  name: string;
  category: string;
  intro: string;
  palette: { base: string; surface: string; ink: string };
  boards: { src: string; alt: string; width?: number; height?: number }[];
};

const projects: Record<string, Project> = {
  "publication-typo-work": {
    number: "06", name: "Ahaana’s Imaginary Jungle", category: "Publication design", intro: "An illustrated publication bringing Ahaana’s imaginary jungle to life.",
    palette: { base: "#eff2e8", surface: "#ffffff", ink: "#274a31" },
    boards: [{ src: "/images/publication-typo/cover.jpg", alt: "Ahaana’s Imaginary Jungle book cover", width: 1414, height: 2000 }, { src: "/images/publication-typo/lion-elephant.jpg", alt: "Illustrated book spread with a lion and elephant", width: 1132, height: 544 }, { src: "/images/publication-typo/langurs-leopard.jpg", alt: "Illustrated book spread with langurs and a leopard", width: 1104, height: 524 }],
  },
  katrankaari: {
    number: "07", name: "Katrankaari", category: "Brand identity & exhibition", intro: "A visual identity and exhibition materials for a textile upcycling initiative.",
    palette: { base: "#f7e9dd", surface: "#ffffff", ink: "#651529" },
    boards: [["introduction", "Katrankaari introduction and upcycled products"], ["banner-standee", "Katrankaari banner and standee designs"], ["exhibition", "Katrankaari exhibition stall"]].map(([name, alt]) => ({ src: `/images/katrankaari/${name}.jpg`, alt })),
  },
  bubbl: {
    number: "01", name: "Bubbl", category: "Brand identity", intro: "A playful bubble tea identity that turns every sip into a soft, sensory experience.",
    palette: { base: "#f5e8f6", surface: "#ffffff", ink: "#41210c" },
    boards: [
      ["hero", "Bubbl brand identity"], ["introduction", "Bubbl brand introduction"], ["brand-logo", "Bubbl brand logo"], ["logo-ideation", "Bubbl logo ideation"], ["final-logo", "Bubbl final logo"], ["palette", "Bubbl colour palette"], ["typography", "Bubbl typography"], ["menu", "Bubbl menu design"],
    ].map(([name, alt]) => ({ src: `/images/bubbl/${name}.png`, alt })),
  },
  "butter-crumb": {
    number: "02", name: "Butter Crumb", category: "Brand identity", intro: "A warm, delicious visual world for a cookie brand that leaves no crumb behind.",
    palette: { base: "#f9efd9", surface: "#fffaf3", ink: "#5c1509" },
    boards: [["brand-guide", "Butter Crumb brand guide"], ["summer-collection", "Butter Crumb summer collection"]].map(([name, alt]) => ({ src: `/images/butter-crumb/${name}.png`, alt })),
  },
  "olive-theory": {
    number: "03", name: "Olive Theory", category: "Hospitality identity", intro: "An Italian dining identity built around warmth, good food, good wine and good company.",
    palette: { base: "#485749", surface: "#edf0cf", ink: "#e0d29a" },
    boards: [["cover", "Olive Theory identity"], ["introduction", "Olive Theory brand introduction"], ["logo-usage", "Olive Theory logo guide"], ["brand-colors", "Olive Theory colours"], ["typeface", "Olive Theory typeface"], ["imagery", "Olive Theory imagery"], ["menu", "Olive Theory menu design"], ["social-media", "Olive Theory social media"]].map(([name, alt]) => ({ src: `/images/olive-theory/${name}.png`, alt })),
  },
  "amara-decor": {
    number: "04", name: "Amara Decor", category: "Furniture branding", intro: "A handcrafted luxury identity that carries warmth and timeless comfort from catalogue to social storytelling.",
    palette: { base: "#e8dcc6", surface: "#f6f0e7", ink: "#5f2924" },
    boards: [["introduction", "Amara Decor brand introduction"], ["seating-series", "Amara Decor seating catalogue"], ["catalogue", "Amara Decor catalogue"], ["founder-story", "Amara Decor founder story"]].map(([name, alt]) => ({ src: `/images/amara-decor/${name}.png`, alt })),
  },
  "visiting-card": {
    number: "05", name: "Visiting Card Design", category: "Luxury stationery", intro: "A minimal, premium card system developed for an emerging jewellery brand with a refined point of view.",
    palette: { base: "#004b3c", surface: "#063f36", ink: "#efc17d" },
    boards: [["cover", "Visiting card design"], ["brief", "Visiting card design brief"]].map(([name, alt]) => ({ src: `/images/visiting-card/${name}.png`, alt })),
  },
};

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();
  const style = { "--case-base": project.palette.base, "--case-surface": project.palette.surface, "--case-ink": project.palette.ink } as CSSProperties;

  return <main className="case-study" style={style}>
    <header className="case-header">
      <Link href="/" aria-label="Back to A Square Design">A SQUARE DESIGN</Link>
      <Link href={`/branding#${slug}`}>← BACK TO BRANDING</Link>
    </header>
    <section className="case-title">
      <span>{project.number} / {project.category}</span>
      <h1>{project.name}.</h1>
      <p>{project.intro}</p>
    </section>
    <section className="case-gallery" aria-label={`${project.name} project boards`}>
      {project.boards.map((board, index) => <figure className={index === 0 ? "case-board case-board-lead" : "case-board"} key={board.src}>
        <Image src={board.src} alt={board.alt} width={board.width ?? (slug === "katrankaari" ? 2000 : 1920)} height={board.height ?? (slug === "katrankaari" ? 1414 : 1080)} sizes="(max-width: 760px) 100vw, 82vw" preload={index === 0} quality={75} />
      </figure>)}
    </section>
    <footer className="case-footer"><Link href={`/branding#${slug}`}>← BACK TO {project.name.toUpperCase()}</Link><span>PROJECT {project.number} / A SQUARE DESIGN</span></footer>
  </main>;
}
