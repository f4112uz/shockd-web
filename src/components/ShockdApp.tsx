"use client";

import React from "react";
import { BreadcrumbBar } from "@/components/BreadcrumbBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JobDetailModal } from "@/components/modals/JobDetailModal";
import { JobModal } from "@/components/modals/JobModal";
import { ReportStoryModal } from "@/components/modals/ReportStoryModal";
import { SpillSignUpModal } from "@/components/modals/SpillSignUpModal";
import { StoryModal } from "@/components/modals/StoryModal";
import { TalentModal } from "@/components/modals/TalentModal";
import { BerandaSection } from "@/components/sections/BerandaSection";
import { CeritaSection } from "@/components/sections/CeritaSection";
import { CvAtsSection } from "@/components/sections/CvAtsSection";
import { GuidelinesSection } from "@/components/sections/GuidelinesSection";
import { HukumSection } from "@/components/sections/HukumSection";
import { KalkulatorSection } from "@/components/sections/KalkulatorSection";
import { KamusHrSection } from "@/components/sections/KamusHrSection";
import { LokerSection } from "@/components/sections/LokerSection";
import { PanduanSection } from "@/components/sections/PanduanSection";
import { RunwaySection } from "@/components/sections/RunwaySection";
import { TalentPoolSection } from "@/components/sections/TalentPoolSection";
import { UuNakerSection } from "@/components/sections/UuNakerSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";
import { ShockdProvider, useShockd } from "@/context/ShockdContext";

function ShockdShell() {
  const { activePage, switchPage, lang } = useShockd();

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <BreadcrumbBar />

      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1 space-y-6">
        {activePage === "beranda" && <BerandaSection />}
        {activePage === "kalkulator" && <KalkulatorSection />}
        {activePage === "runway" && <RunwaySection />}
        {activePage === "kamus-hr" && <KamusHrSection />}
        {activePage === "cv-ats" && <CvAtsSection />}
        {activePage === "panduan" && <PanduanSection />}
        {activePage === "komunitas-waitlist" && <WaitlistSection />}
        {activePage === "cerita" && <CeritaSection />}
        {activePage === "loker" && <LokerSection />}
        {activePage === "talent-pool" && <TalentPoolSection />}
        {activePage === "hukum" && <HukumSection />}
        {activePage === "guidelines" && <GuidelinesSection />}
        {activePage === "uu-naker" && <UuNakerSection />}

        {activePage !== "beranda" && (
          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={() => switchPage("beranda")}
              className="btn-secondary tap-target text-xs"
              style={{ minHeight: "38px", padding: "0.45rem 1.25rem" }}
            >
              {lang === "en" ? "Back to Home" : "Kembali ke Beranda"}
            </button>
          </div>
        )}
      </main>

      <Footer />

      <SpillSignUpModal />
      <StoryModal />
      <JobModal />
      <JobDetailModal />
      <TalentModal />
      <ReportStoryModal />
    </>
  );
}

export function ShockdApp() {
  return (
    <ShockdProvider>
      <ShockdShell />
    </ShockdProvider>
  );
}
