import Link from "next/link";

const categories = [
  { name: "Branding", description: "Identity and strategy", href: "/branding" },
  { name: "Social", description: "Social media and campaigns", href: "/social" },
  { name: "Digital", description: "Web design and development", href: "/digital" },
  { name: "Visuals", description: "Photography and film", href: "/visuals" },
];

export default function WorkPage() {
  return <main className="work-hub">
    <header className="work-hub-header"><Link href="/">A SQUARE DESIGN</Link><Link href="/">← HOME</Link></header>
    <div className="work-hub-intro"><span>SELECTED WORK</span><h1>Our work.</h1><p>Explore the ideas, identities and experiences we create.</p></div>
    <nav className="work-hub-grid" aria-label="Explore work categories">
      {categories.map((category, index) => <Link href={category.href} key={category.name}><span>0{index + 1} / {category.description}</span><h2>{category.name}</h2><strong>EXPLORE WORK ↗</strong></Link>)}
    </nav>
  </main>;
}
