import Image from "next/image";
import Link from "next/link";

type Campaign = { number: string; name: string; focus: string; collage: string; feed?: string; extraFeed?: string };

const campaigns: Campaign[] = [
  { number: "01", name: "Olive Theory", focus: "Restaurant storytelling", collage: "/images/social/olive-theory-collage.png", feed: "/images/social/olive-theory-feed.png" },
  { number: "02", name: "Bubbl", focus: "Summer collection launch", collage: "/images/social/bubbl-collage.png", feed: "/images/social/bubbl-feed.png" },
  { number: "03", name: "Coffee Point", focus: "Coffee culture campaign", collage: "/images/social/coffee-point-collage.png", feed: "/images/social/coffee-point-feed.png" },
  { number: "04", name: "Blooming Minds", focus: "Mental wellness education", collage: "/images/social/blooming-minds-collage.png", feed: "/images/social/blooming-minds-feed.png" },
  { number: "05", name: "The Rising Moms Conclave", focus: "Community and event content", collage: "/images/social/rising-moms-collage.png", feed: "/images/social/rising-moms-feed.png" },
  { number: "06", name: "Chawla Art Gallery", focus: "Exhibition campaign", collage: "/images/social/chawla-art-gallery-collage.png", feed: "/images/social/chawla-art-gallery-feed.png" },
  { number: "07", name: "Samak Landscape", focus: "Landscape storytelling", collage: "/images/social/samak-collage.png", feed: "/images/social/samak-feed.png" },
  { number: "08", name: "Handbag Campaign", focus: "Collection launch", collage: "/images/social/handbag-collage.png", feed: "/images/social/handbag-feed-1.png" },
];

export default function SocialPage() {
  return <main className="social-index">
    <header className="social-header"><Link href="/">A SQUARE DESIGNS</Link><span>WORK / SOCIAL</span><Link href="/#work">← HOME</Link></header>
    <section className="social-intro"><span>SELECTED WORK / SOCIAL ARCHIVE</span><h1>SOCIAL.</h1><p>Campaigns, content systems and social worlds built to be seen.</p></section>
    <section className="social-list" aria-label="Social media work">
      {campaigns.map((campaign, index) => <article className="social-project" key={campaign.number}>
        <header className="social-project-heading"><span>{campaign.number} /</span><h2>{campaign.name}</h2><p>{campaign.focus}</p></header>
        <div className={`social-project-art ${!campaign.feed ? "social-project-art-solo" : ""}`}>
          {campaign.feed && <Image className="social-feed" src={campaign.feed} alt={`${campaign.name} social media feed`} width={1024} height={1536} sizes="(max-width: 760px) 56vw, 23vw" quality={75} preload={index === 0} />}
          <Image className="social-collage" src={campaign.collage} alt={`${campaign.name} campaign collage`} width={1524} height={1051} sizes="(max-width: 760px) 100vw, 52vw" quality={75} preload={index === 0} />
          {campaign.extraFeed && <Image className="social-feed social-extra-feed" src={campaign.extraFeed} alt={`${campaign.name} alternate social feed`} width={1024} height={1536} sizes="(max-width: 760px) 56vw, 18vw" quality={75} />}
        </div>
      </article>)}
    </section>
  </main>;
}
