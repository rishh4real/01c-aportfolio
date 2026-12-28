import Image from "next/image";
import Link from "next/link";

type Brand = {
  number: string;
  name: string;
  category: string;
  intro: string;
  slug: string;
  boards: { src: string; alt: string; width?: number; height?: number }[];
};

const brands: Brand[] = [
  { number: "01", name: "Bubbl", category: "Brand identity", intro: "A playful bubble tea identity that turns every sip into a soft, sensory experience.", slug: "bubbl", boards: [["hero", "Bubbl brand identity"], ["introduction", "Bubbl introduction"], ["brand-logo", "Bubbl logo"], ["logo-ideation", "Bubbl logo ideation"], ["final-logo", "Bubbl final logo"], ["palette", "Bubbl palette"], ["typography", "Bubbl typography"], ["menu", "Bubbl menu"]].map(([name, alt]) => ({ src: `/images/bubbl/${name}.png`, alt })) },
  { number: "02", name: "Butter Crumb", category: "Brand identity", intro: "A warm, delicious visual world for a cookie brand that leaves no crumb behind.", slug: "butter-crumb", boards: [["brand-guide", "Butter Crumb brand guide"], ["summer-collection", "Butter Crumb summer collection"]].map(([name, alt]) => ({ src: `/images/butter-crumb/${name}.png`, alt })) },
  { number: "03", name: "Olive Theory", category: "Hospitality identity", intro: "An Italian dining identity built around warmth, good food, good wine and good company.", slug: "olive-theory", boards: [["cover", "Olive Theory identity"], ["introduction", "Olive Theory introduction"], ["logo-usage", "Olive Theory logo guide"], ["brand-colors", "Olive Theory colours"], ["typeface", "Olive Theory typeface"], ["imagery", "Olive Theory imagery"], ["menu", "Olive Theory menu"], ["social-media", "Olive Theory social media"]].map(([name, alt]) => ({ src: `/images/olive-theory/${name}.png`, alt })) },
  { number: "04", name: "Amara Decor", category: "Furniture branding", intro: "A handcrafted luxury identity that carries warmth and timeless comfort from catalogue to social storytelling.", slug: "amara-decor", boards: [["introduction", "Amara Decor introduction"], ["seating-series", "Amara Decor seating series"], ["catalogue", "Amara Decor catalogue"], ["founder-story", "Amara Decor founder story"]].map(([name, alt]) => ({ src: `/images/amara-decor/${name}.png`, alt })) },
  { number: "05", name: "Visiting Card Design", category: "Luxury stationery", intro: "A minimal, premium card system developed for an emerging jewellery brand with a refined point of view.", slug: "visiting-card", boards: [["cover", "Visiting Card Design"], ["brief", "Visiting Card Design brief"]].map(([name, alt]) => ({ src: `/images/visiting-card/${name}.png`, alt })) },
  { number: "06", name: "Ahaana’s Imaginary Jungle", category: "Publication design", intro: "An illustrated publication bringing Ahaana’s imaginary jungle to life.", slug: "publication-typo-work", boards: [{ src: "/images/publication-typo/cover.jpg", alt: "Ahaana’s Imaginary Jungle book cover", width: 1414, height: 2000 }, { src: "/images/publication-typo/lion-elephant.jpg", alt: "Illustrated book spread with a lion and elephant", width: 1132, height: 544 }, { src: "/images/publication-typo/langurs-leopard.jpg", alt: "Illustrated book spread with langurs and a leopard", width: 1104, height: 524 }] },
  { number: "07", name: "Katrankaari", category: "Brand identity & exhibition", intro: "A visual identity and exhibition materials for a textile upcycling initiative.", slug: "katrankaari", boards: [["introduction", "Katrankaari introduction and upcycled products"], ["banner-standee", "Katrankaari banner and standee designs"], ["exhibition", "Katrankaari exhibition stall"]].map(([name, alt]) => ({ src: `/images/katrankaari/${name}.jpg`, alt })) },
];

export default function BrandingPage() {
  return <main className="branding-index">
    <header className="branding-header"><Link href="/">A SQUARE DESIGNS</Link><span>WORK / BRANDING</span><Link href="/#work">← HOME</Link></header>
    <div className="branding-intro"><span>SELECTED WORK / BRAND ARCHIVE</span><h1>BRANDING.</h1><p>A growing archive of identity systems, shown in full.</p></div>
    <section className="branding-list" aria-label="Branding projects">
      {brands.map((brand) => <article className="brand-row" id={brand.slug} key={brand.slug}>
        <header className="brand-row-meta">
          <span>{brand.number}</span>
          <div><p>{brand.category}</p><h2>{brand.name}</h2><p className="brand-row-intro">{brand.intro}</p><Link href={`/work/${brand.slug}`}>OPEN PROJECT ↗</Link></div>
        </header>
        <div className="brand-row-boards">
          {brand.boards.map((board, index) => <figure key={board.src} className={index === 0 ? "brand-board brand-board-lead" : "brand-board"}>
            <Image src={board.src} alt={board.alt} width={board.width ?? (brand.slug === "katrankaari" ? 2000 : 1920)} height={board.height ?? (brand.slug === "katrankaari" ? 1414 : 1080)} sizes="(max-width: 800px) 100vw, 65vw" quality={75} preload={brand.number === "01" && index === 0} />
          </figure>)}
        </div>
      </article>)}
    </section>
  </main>;
}
