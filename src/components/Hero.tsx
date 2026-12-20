import fs from "fs";
import path from "path";
import { PERSONAL_INFO } from "@/data/content";
import ProfilePortrait from "./ProfilePortrait";
import HeroClient from "./HeroClient";

export default function Hero() {
  const resumeDiskPath = path.join(
    process.cwd(),
    "public",
    "Sujal_Kumar_Kanu_Resume_2026.pdf"
  );
  const hasResume = fs.existsSync(resumeDiskPath);

  return (
    <section
      id="home"
      aria-label="Home Introduction"
      className="proof-ground proof-fade-bottom hero-stage w-full"
    >
      <div className="container relative z-[var(--z-base)]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-[var(--space-lg)] lg:gap-[var(--space-2xl)]">
          <div className="order-2 lg:order-1 min-w-0">
            <HeroClient
              hasResume={hasResume}
              resumePath={PERSONAL_INFO.resumePath}
              socials={PERSONAL_INFO.socials}
            />
          </div>
          <div className="order-1 lg:order-2 w-full max-w-[200px] sm:max-w-[260px] lg:max-w-[390px] lg:justify-self-end mx-auto lg:mx-0">
            <ProfilePortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
