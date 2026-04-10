import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { ProblemSection } from "@/components/ProblemSection";
import { HowItWorks } from "@/components/HowItWorks";
import { OnboardingTimeline } from "@/components/OnboardingTimeline";
import { ValueProps } from "@/components/ValueProps";
import { ReviewAutomation } from "@/components/ReviewAutomation";
import { DashboardPreview } from "@/components/DashboardPreview";
import { AdditionalServices } from "@/components/AdditionalServices";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ProblemSection />
        <HowItWorks />
        <OnboardingTimeline />
        <ValueProps />
        <ReviewAutomation />
        <DashboardPreview />
        <AdditionalServices />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
