import { EditorialHero } from "../components/EditorialHero";
import type { Metadata } from "next";

const previewImage = "https://www.asquaredesign.com/images/editorial/hero-ideas-made-visual-new.jpg";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    url: "https://www.asquaredesign.com/",
    siteName: "A Square Design",
    title: "A Square Design — Independent Design Magazine",
    description: "A Square Design is an independent studio for visual culture.",
    images: [{ url: previewImage, width: 1691, height: 930, alt: "Ideas made visual. Brands made memorable." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Square Design — Independent Design Magazine",
    description: "A Square Design is an independent studio for visual culture.",
    images: [previewImage],
  },
};

export default function Home() {
  return <EditorialHero />;
}
