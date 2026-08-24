import { profile } from "@/lib/content";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-[88px] border-t border-line">
      <div className="shell">
        <Reveal>
          <div
            className="rounded-2xl border border-line bg-surface p-[clamp(28px,6vw,58px)]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 70% 130% at 15% 0%, rgba(62,214,192,.09), transparent 62%)",
            }}
          >
            <div className="text-center mb-9">
              <h2 className="h2">Looking for a senior full stack engineer?</h2>
              <p className="text-muted max-w-[480px] mx-auto">
                I&apos;m available now, working remotely from {profile.location} with full overlap on
                US Eastern hours.
              </p>
            </div>

            <ContactForm />

            <div className="flex flex-wrap gap-3 justify-center mt-10 pt-8 border-t border-line">
              <a
                className="btn btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn btn-ghost" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
