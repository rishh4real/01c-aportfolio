"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#studio" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

const workImages = [
  { src: "/images/editorial/work/brand-bubbl.png", alt: "Bubbl identity and strategy project", href: "/work" },
  { src: "/images/editorial/work/social-bubbl.png", alt: "Social media campaigns", href: "/social" },
  { src: "/images/editorial/work/digital-laptops.png", alt: "Digital and web development work", href: "/digital" },
  { src: "/images/editorial/work/visuals-mumbai.png", alt: "Photography and film visual work", href: "/visuals" },
];

const clientLogos = [
  { name: "Blooming Minds", src: "/images/editorial/clients-blooming-minds.png" },
  { name: "Spirituality Groups", src: "/images/editorial/clients-spirituality.png" },
  { name: "The Rising Moms Conclave", src: "/images/editorial/clients-rising-moms.png" },
  { name: "Vb Clinics", src: "/images/editorial/clients-vb-clinics.png" },
  { name: "Kavita Khosla", src: "/images/editorial/clients-kavita-khosla.png" },
  { name: "Chawla Art Gallery", src: "/images/editorial/clients-chawla-art.png" },
  { name: "Kineta Talent", src: "/images/editorial/clients-kineta.png" },
  { name: "Samak", src: "/images/editorial/clients-samak.png" },
  { name: "Thomas Cook", src: "/images/editorial/clients-thomas-cook.png" },
  { name: "SOTC", src: "/images/editorial/clients-sotc.png" },
  { name: "Katrankaari", src: "/images/editorial/clients-katrankaari.png" },
];

function indiaTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function RegistrationMark({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`registration-mark ${className}`}>+</span>;
}

function EditorialHeader() {
  const [time, setTime] = useState(indiaTime);

  useEffect(() => {
    const updateTime = () => setTime(indiaTime());
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="editorial-header">
      <a href="#top" className="masthead" aria-label="A Square Design home">
        <span className="masthead-name">A SQUARE DESIGNS</span>
        <span className="masthead-sub">INDEPENDENT<br />CREATIVE STUDIO</span>
      </a>
      <nav aria-label="Main navigation" className="magazine-nav">
        {navigation.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
      </nav>
      <p className="local-time">INDIA / <time>{time}</time> LOCAL</p>
      <a className="start-project" href="mailto:aadishreearora@asquaredesign.com">Start a Project <span aria-hidden="true">↗</span></a>
    </header>
  );
}

export function EditorialHero() {
  const [activeImage, setActiveImage] = useState<(typeof workImages)[number] | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const sections = [...document.querySelectorAll<HTMLElement>(".reveal-section")];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top" className="editorial-page">
      <EditorialHeader />
      <section className="hero-magazine hero-replacement" aria-label="Ideas made visual">
        <aside className="hero-reference-rail" aria-hidden="true"><span>001</span><i /></aside>
        <Image className="hero-visual-art" src="/images/editorial/hero-ideas-made-visual-new.jpg" alt="Ideas made visual. Brands made memorable." width={1691} height={930} sizes="100vw" quality={80} preload />
      </section>

      <section className="services-page reveal-section" id="services" aria-labelledby="services-title">
        <span className="services-index" aria-hidden="true">002</span>
        <div className="services-rule" aria-hidden="true" />
        <div className="services-layout">
          <h2 id="services-title">
            We bring ideas to life<br />
            Across screens, spaces<br />
            And everything in between.
          </h2>
          <p className="services-copy">
            From first spark to final detail, we turn ambitious ideas into distinctive brand worlds people remember.
          </p>
        </div>
        <Image className="services-sign" src="/images/editorial/services-sign.png" alt="A Square Design graphic collage" width={1774} height={887} sizes="(max-width: 860px) 80vw, 36vw" quality={75} />
        <p className="services-strip" aria-label="Services">
          <a href="/work">BRANDING</a><i aria-hidden="true" />
          <a href="/digital">DIGITAL</a><i aria-hidden="true" />
          <a href="/social">SOCIAL</a><i aria-hidden="true" />
          <span>INFLUENCE</span><i aria-hidden="true" />
          <span>WEBSITES</span><i aria-hidden="true" />
          <a href="/visuals">PHOTO &amp; FILM</a>
        </p>
      </section>

      <section className="selected-work reveal-section" id="work" aria-label="Selected work">
        <aside className="selected-work-rail" aria-hidden="true"><span>003</span><i /></aside>
        <div className="work-grid">
          {workImages.map((image) => image.href ? (
            <a key={image.src} href={image.href} className="work-image-button" aria-label={`View ${image.alt}`}>
              <Image src={image.src} alt={image.alt} width={1086} height={1448} sizes="(max-width: 860px) 50vw, 25vw" quality={75} />
            </a>
          ) : (
            <button key={image.src} type="button" className="work-image-button" onClick={() => setActiveImage(image)} aria-label={`View ${image.alt}`}>
              <Image src={image.src} alt={image.alt} width={1086} height={1448} sizes="(max-width: 860px) 50vw, 25vw" quality={75} />
            </button>
          ))}
        </div>
      </section>

      <section className="closing-strip reveal-section" aria-label="A Square Designs sign-off">
        <span className="closing-index" aria-hidden="true">004</span>
        <div className="closing-message" aria-label="Concept, create, connect">
          <strong>CONCEPT</strong><i aria-hidden="true" />
          <strong>CREATE</strong><i aria-hidden="true" />
          <strong>CONNECT</strong>
        </div>
        <div className="closing-copy">
          <p>CREATIVITY THAT<br />CONNECTS AND<br />LEAVES AN IMPRESSION.</p>
          <small>A SQUARE DESIGNS<br />© 2026</small>
        </div>
      </section>

      <section className="about-page reveal-section" id="studio" aria-labelledby="story-title">
        <aside className="story-rail" aria-hidden="true"><span>005</span><i /><span className="visionary-index">006</span></aside>
        <div className="story-content">
          <span id="story-title" className="story-label">OUR STORY</span>
          <p className="story-lead"><strong>A Square Design</strong> started with a simple belief: creativity shouldn&apos;t have to fit into a box. What began with a love for design and visual storytelling has grown into a multidisciplinary creative agency exploring brand identities, digital experiences, photography, content and spatial design.</p>
        </div>

        <div className="visionary-page" aria-labelledby="visionary-title">
          <div className="visionary-portrait">
            <span aria-hidden="true" />
            <b aria-hidden="true">A</b>
            <Image src="/images/editorial/aadishree-cutout.png" alt="Aadishree, founder of A Square Design" width={335} height={514} sizes="(max-width: 860px) 80vw, 35vw" />
            <small>FOUNDER<br />CREATIVE DIRECTOR</small>
            <em aria-hidden="true">A / 01</em>
          </div>
          <div className="visionary-copy">
            <p id="visionary-title" className="visionary-kicker">THE VISIONARY<br />BEHIND THE VISION</p>
            <h3>HI, I&apos;M<br />AADISHREE</h3>
            <p className="visionary-intro">The person behind the pixels, ideas and occasional creative chaos.</p>
            <p>A creative at heart with a background in visual communication, I started A Square Design with a simple idea: good design goes beyond making things look good. It&apos;s about ideas, experiences and the stories brands tell.</p>
            <p>With a love for exploring different creative disciplines, I bring together branding, design, digital media and visual storytelling to help businesses find their voice and bring their ideas to life.</p>
            <a className="visionary-email" href="mailto:aadishreearora@asquaredesign.com">aadishreearora@asquaredesign.com</a>
          </div>
          <div className="visionary-values" aria-label="A Square Designs values">
            <span>CURIOUS</span><i aria-hidden="true" />
            <span>THOUGHTFUL</span><i aria-hidden="true" />
            <span>EXPERIMENTAL</span>
          </div>
        </div>
      </section>

      <section className="clients-page reveal-section" id="clients" aria-labelledby="clients-title">
        <aside className="clients-rail" aria-hidden="true"><span>007</span><i /></aside>
        <div className="clients-marquee-content">
          <h2 id="clients-title">OUR CLIENTS</h2>
          <div className="logo-marquee" aria-label="Our client logos">
            <div className="logo-marquee-track">
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <div className="marquee-logo" data-client={client.name} key={`${client.name}-${index}`} aria-hidden={index >= clientLogos.length}>
                  <Image src={client.src} alt={index < clientLogos.length ? `${client.name} logo` : ""} width={1440} height={1440} sizes="(max-width: 860px) 200px, 300px" quality={75} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-page reveal-section" id="contact" aria-labelledby="contact-title">
        <aside className="contact-rail" aria-hidden="true"><span>008</span><i /></aside>
        <div className="contact-main">
          <span className="contact-kicker">START A CONVERSATION</span>
          <h2 id="contact-title">LET&apos;S MAKE<br />SOMETHING<br /><em>MEMORABLE.</em></h2>
          <a className="contact-email" href="mailto:projects@asquaredesign.com">projects@asquaredesign.com</a>
          <div className="contact-actions" aria-label="Contact channels">
            <a href="mailto:projects@asquaredesign.com" aria-label="Email A Square Designs" className="contact-icon mail-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="1" /><path d="m3 6 9 7 9-7" /></svg>
            </a>
            <a href="tel:+917042323641" aria-label="Call Aadishree Arora at +91 70423 23641" className="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5 4.6 6.1c-.8.8.2 4.1 2.4 7.2 2.3 3.2 5.6 5.4 6.5 4.6l2.7-2.6-2.9-3-1.8 1.3c-.9-.3-2.6-2.1-3.1-3L9.7 8 7.2 3.5Z" /></svg></a>
            <a href="https://wa.me/917042323641" target="_blank" rel="noreferrer" aria-label="Message Aadishree Arora on WhatsApp" className="contact-icon whatsapp-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.2-4.1a8.1 8.1 0 1 1 15.1-4.1Z" /><path d="M9 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c.5 1 1.3 1.8 2.3 2.2l.7-.5c.2-.1.4-.1.6 0l1.5.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-.5.2-1.1.3-1.7.1-2.2-.6-4.9-3.1-5.6-5.2-.2-.6-.2-1.3.1-1.8Z" /></svg></a>
            <a href="https://www.instagram.com/aadishreeee/?__pwa=1" target="_blank" rel="noreferrer" aria-label="Follow Aadishree Arora on Instagram" className="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r="1" /></svg></a>
            <a href="https://www.linkedin.com/in/aadishree-arora/" target="_blank" rel="noreferrer" aria-label="Connect with Aadishree Arora on LinkedIn" className="contact-icon linkedin-icon">in</a>
          </div>
          <Image className="contact-envelope" src="/images/editorial/contact-envelope.png" alt="Blue envelope with a colourful letter" width={1448} height={1086} sizes="(max-width: 860px) 65vw, 35vw" quality={75} />
        </div>
        <aside className="contact-services" aria-labelledby="services-title">
          <span id="services-title">ALL SERVICES</span>
          <ol>
            <li>Brand identity<br />and strategy</li>
            <li>Web design<br />and development</li>
            <li>Social media design<br />and management</li>
            <li>Influencer<br />marketing</li>
            <li>Interior design</li>
            <li>Photo &amp; film</li>
          </ol>
          <div className="services-enquiry">
            <strong>DIDN&apos;T FIND<br />WHAT YOU NEED?</strong>
            <p>Contact us to know more and enquire.</p>
            <a href="https://wa.me/917042323641?text=Hey%20Aadishree%2C%20I%20just%20want%20to%20connect%20regarding%20your%20services." target="_blank" rel="noreferrer">ENQUIRE ↗</a>
          </div>
          <Image className="contact-paper-signature" src="/images/editorial/client-paper-logo.png" alt="A Square Designs" width={1312} height={1199} sizes="160px" quality={75} />
        </aside>
      </section>

      <footer className="site-credit reveal-section">
        <span aria-hidden="true" />
        <a href="https://shauryaai.vercel.app/" target="_blank" rel="noreferrer">Built by Shaurya.ai ↗</a>
      </footer>

      {activeImage && (
        <div className="image-popover" role="dialog" aria-modal="true" aria-label={activeImage.alt} onClick={() => setActiveImage(null)}>
          <button type="button" className="image-popover-close" aria-label="Close enlarged image" onClick={() => setActiveImage(null)}>×</button>
          <img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </main>
  );
}
