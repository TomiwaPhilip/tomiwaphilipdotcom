import Script from "next/script";
import { Nav } from "@/components/ui/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AIPractice } from "@/components/sections/AIPractice";
import { TaglineReveal } from "@/components/sections/TaglineReveal";
import { Missions } from "@/components/sections/Missions";
import { SkillsCloud } from "@/components/sections/SkillsCloud";
import { Writing } from "@/components/sections/Writing";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Recommendations } from "@/components/sections/Recommendations";
import { Now } from "@/components/sections/Now";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { getAllWritingAsync } from "@/lib/writing";
import { getGalleryPhotos } from "@/lib/gallery";
import { getRecommendations } from "@/lib/recommendations";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function Home() {
  const [posts, { photos, albums, livePhotoCount }] = await Promise.all([
    getAllWritingAsync(),
    getGalleryPhotos(),
  ]);
  const recommendations = getRecommendations();

  const heroPhoto =
    photos.find((p) => p.albumId === "tokenized-conference") ?? photos[0];

  const featuredHomeImagesJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.fullName,
    url: site.url,
    image: [
      ...(heroPhoto?.src ? [heroPhoto.src] : []),
      ...albums
        .slice(0, 6)
        .map((a) => a.coverSrc)
        .filter((u): u is string => Boolean(u)),
    ],
  };

  return (
    <>
      <Nav />
      <main id="main" className="relative">
        <Hero heroPhoto={heroPhoto} />
        <About />
        <AIPractice />
        <TaglineReveal />
        <Missions />
        <SkillsCloud />
        <Writing posts={posts} />
        <GalleryPreview albums={albums} livePhotoCount={livePhotoCount} />
        <Recommendations items={recommendations} />
        <Now />
        <Contact />
      </main>
      <Footer />
      <Script
        id="ld-home-images"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(featuredHomeImagesJsonLd),
        }}
      />
    </>
  );
}
