import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { site, siteUrl } from "@/data/site";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { Education } from "@/sections/education";
import { Goals } from "@/sections/goals";
import { Hero } from "@/sections/hero";
import { Interests } from "@/sections/interests";
import { Learning } from "@/sections/learning";
import { Projects } from "@/sections/projects";
import { Skills } from "@/sections/skills";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description: site.description,
  url: siteUrl,
  sameAs: [site.links.github, site.links.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a href="#about" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-ice px-4 py-3 font-semibold text-abyss focus:translate-y-0">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Interests />
        <Learning />
        <Projects />
        <Education />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
