import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import { profile } from "@/lib/content";

export default function Page() {
  return (
    <>
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-line py-8 font-mono text-xs text-dim">
        <div className="shell flex flex-wrap gap-3 justify-between items-center">
          <span>
            {profile.name} — {profile.title}
          </span>
          <span>{profile.location} · Remote</span>
        </div>
      </footer>
    </>
  );
}
