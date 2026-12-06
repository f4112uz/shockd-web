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
import { ShockdProvider, useShockd } from "@/context/ShockdContext";

function ShockdShell({ children }: { children: React.ReactNode }) {
  const { activePage, switchPage, lang } = useShockd();

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <BreadcrumbBar />

      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1 space-y-6">
        {children}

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

export function ShockdApp({ children }: { children: React.ReactNode }) {
  return (
    <ShockdProvider>
      <ShockdShell>{children}</ShockdShell>
    </ShockdProvider>
  );
}
