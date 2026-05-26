import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import BlogPreview from "@/components/BlogPreview";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans" id="home">
      {/* Dynamic Sticky Header */}
      <Navbar />

      {/* Hero Presentation */}
      <Hero />

      {/* Credibility proof metrics */}
      <SocialProof />

      {/* Core Capability Cards */}
      <Features />

      {/* Interactive Workflow Step Indicator */}
      <HowItWorks />

      {/* Trust Metrics & Client Reviews */}
      <Reviews />

      {/* Blog Highlight Card */}
      <BlogPreview />

      {/* Structured Accordion FAQs */}
      <FAQ />

      {/* Integrated Form Footer */}
      <Footer />
    </main>
  );
}
