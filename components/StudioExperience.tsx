"use client";

import { useState } from "react";
import { MEDIA } from "@/data/media";
import { getFirstAvailableIsoDate } from "@/lib/schedule";
import { useScheduleDays } from "@/lib/useScheduleDays";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { MediaResultsSection } from "@/components/MediaResultsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { BookingSummaryBar } from "@/components/BookingSummaryBar";
import { BookingDrawer } from "@/components/BookingDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function StudioExperience() {
  const scheduleDays = useScheduleDays();
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerStep, setDrawerStep] = useState<1 | 2 | 3>(1);
  const [selectedDateOverride, setSelectedDateOverride] = useState<string>("");
  const selectedDate = selectedDateOverride || getFirstAvailableIsoDate(scheduleDays);

  const hasMediaSection =
    MEDIA.videos.some((v) => Boolean(v.src)) ||
    MEDIA.beforeAfter.some((b) => Boolean(b.beforeImage?.trim() && b.afterImage?.trim()));

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenBookingFromHeader = () => {
    setDrawerStep(1);
    setDrawerOpen(true);
  };

  const handleQuickBookFromHero = (serviceId: string, isoDate: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    setSelectedDateOverride(isoDate);
    setDrawerStep(2);
    setDrawerOpen(true);
  };

  const handleContinueFromSummaryBar = () => {
    setDrawerStep(2);
    setDrawerOpen(true);
  };

  return (
    <>
      <Header
        hasMediaSection={hasMediaSection}
        onOpenBooking={handleOpenBookingFromHeader}
      />

      <main id="conteudo-principal" className="flex-1">
        <Hero onQuickBook={handleQuickBookFromHero} />
        <ServicesSection
          selectedIds={selectedServiceIds}
          onToggleService={toggleService}
        />
        <ProcessSection />
        <MediaResultsSection />
        <ReviewsSection />
        <LocationSection />
      </main>

      <Footer />

      <BookingSummaryBar
        selectedIds={selectedServiceIds}
        onClear={() => setSelectedServiceIds([])}
        onContinue={handleContinueFromSummaryBar}
      />

      <WhatsAppFloat hasSummaryBar={selectedServiceIds.length > 0} />

      <BookingDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        selectedServiceIds={selectedServiceIds}
        onToggleService={toggleService}
        step={drawerStep}
        onStepChange={setDrawerStep}
        selectedDate={selectedDate}
        onDateChange={setSelectedDateOverride}
      />
    </>
  );
}
