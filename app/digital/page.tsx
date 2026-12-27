import Image from "next/image";
import Link from "next/link";

const projects = [
  { number: "01", name: "Katrankaari", status: "Work in progress — the final site is still being refined.", href: "https://katrankari.vercel.app/", image: "/images/digital/katrankaari.png", alt: "Katrankaari website on laptop and phone", theme: "digital-katrankaari" },
  { number: "02", name: "Ikehu", status: "A distinct digital experience for the talent edit.", href: "https://www.ikehu.in/", image: "/images/digital/ikehu.png", alt: "Ikehu website on laptop and phone", theme: "digital-ikehu" },
  { number: "03", name: "The Protein Drop", status: "A bold, appetite-led ordering experience.", href: "https://www.theproteindrop.com/", image: "/images/digital/the-protein-drop.png", alt: "The Protein Drop website on laptop and phone", theme: "digital-protein-drop" },
];

export default function DigitalPage() {
  return (
    <main className="digital-index">
      <header className="digital-header">
        <Link href="/">A SQUARE DESIGNS</Link><span>WORK / WEB DEVELOPMENT</span><Link href="/#work">← HOME</Link>
      </header>
      <section className="digital-title"><span>03 / DIGITAL</span><h1>BUILT FOR<br />THE WEB.</h1><p>Websites with clarity, character and purpose.</p></section>
      <section className="digital-list" aria-label="Web development projects">
        {projects.map((project, index) => <article className={`digital-project ${project.theme}`} key={project.name}>
          <div className="digital-project-copy"><span>{project.number} / WEBSITE</span><h2>{project.name}</h2><p>{project.status}</p><a href={project.href} target="_blank" rel="noreferrer">{index === 0 ? "Preview project" : "Visit website"} ↗</a></div>
          <a className="digital-project-image" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} website`}><Image src={project.image} alt={project.alt} width={1800} height={1200} sizes="(max-width: 760px) 100vw, 60vw" quality={75} preload={index === 0} /></a>
        </article>)}
      </section>
      <footer className="digital-footer"><span>SELECTED DIGITAL WORK</span><span>MORE COMING SOON</span></footer>
    </main>
  );
}
