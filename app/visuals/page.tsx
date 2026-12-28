import Image from "next/image";
import Link from "next/link";

const visuals = [
  { number: "01", title: "Mumbai, Evening Drive", src: "/images/visuals/mumbai-evening-drive.jpg", className: "visual-hero", alt: "Mumbai Sea Link at evening" },
  { number: "02", title: "The Good Boy", src: "/images/visuals/good-boy.jpg", className: "visual-dog", alt: "Dog in warm evening light" },
  { number: "03", title: "Nightcap", src: "/images/visuals/nightcap.jpg", className: "visual-nightcap", alt: "Cocktail served beside a glowing moon lamp" },
  { number: "04", title: "Qutub Minar, Delhi", src: "/images/visuals/qutub-minar.jpg", className: "visual-qutub", alt: "Qutub Minar against a blue sky" },
  { number: "05", title: "The Lineup", src: "/images/visuals/lineup.jpg", className: "visual-lineup", alt: "A lineup of whisky bottles" },
  { number: "06", title: "The Fountain", src: "/images/visuals/fountain.jpg", className: "visual-fountain", alt: "Fountain in a landscaped garden" },
  { number: "07", title: "The Clubhouse", src: "/images/visuals/clubhouse.jpg", className: "visual-clubhouse", alt: "White heritage clubhouse framed by flowers" },
];

export default function VisualsPage() {
  return (
    <main className="visuals-index">
      <header className="visuals-header">
        <Link href="/" className="visuals-wordmark">A SQUARE DESIGNS</Link>
        <span>WORK / PHOTO &amp; FILM</span>
        <Link href="/#work">← HOME</Link>
      </header>

      <section className="visuals-title" aria-labelledby="visuals-heading">
        <span>04 / PHOTO &amp; FILM</span>
        <h1 id="visuals-heading">VISUALS.</h1>
        <div>
          <p>A different way of seeing.</p>
          <strong>SELECTED PHOTOGRAPHY</strong>
        </div>
      </section>

      <section className="visuals-grid" aria-label="Selected photography">
        {visuals.map((item, index) => (
          <figure className={`visual-card ${item.className}`} key={item.number}>
            <Image
              src={item.src}
              alt={item.alt}
              width={item.number === "06" ? 1800 : 1350}
              height={item.number === "06" ? 1350 : 1800}
              sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 42vw"
              quality={75}
              preload={index === 0}
            />
            <figcaption><b>{item.number}</b><span>{item.title}</span></figcaption>
          </figure>
        ))}
      </section>

      <section className="visuals-video-enquiry" aria-labelledby="video-enquiry-title">
        <h2 id="video-enquiry-title">Looking for video samples?</h2>
        <p>Reach out to us directly and we&apos;ll share our film work with you.</p>
        <a href="mailto:projects@asquaredesign.com?subject=Video%20samples%20enquiry">GET IN TOUCH ↗</a>
      </section>
      <footer className="visuals-footer"><span>VISUALS ARCHIVE / 2026</span><span>7 WORKS / PHOTO &amp; FILM</span></footer>
    </main>
  );
}
