"use client";

import { motion } from "motion/react";
import { SlidersHorizontal, UserSearch, FileText, BarChart3, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: SlidersHorizontal,
      iconBg: "bg-blue-50 text-blue-600 border border-blue-100",
      title: "Define Ideal Customer Profile (ICP)",
      description: "Set parameters like targeted tech-stacks (e.g. Next.js, Stripe), company sizes, geographic headquarters, and active job hiring titles.",
    },
    {
      num: "02",
      icon: UserSearch,
      iconBg: "bg-amber-50 text-amber-600 border border-amber-100",
      title: "Discover Enriched Matches",
      description: "Our core engine crawls the open web to find exact decision-maker profiles, fetches verified emails, and flags real-time intent triggers.",
    },
    {
      num: "03",
      icon: FileText,
      iconBg: "bg-indigo-50 text-indigo-600 border border-indigo-100",
      title: "Author Smart Outreach",
      description: "AI reads the direct profile signals to draft high-relevance personal hooks that directly address the prospect's current operational status.",
    },
    {
      num: "04",
      icon: BarChart3,
      iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
      title: "Track Replies & Scale",
      description: "Monitor deliverability and direct reply sentiments. Automatically hand positive prospects to your CRM to quickly book demonstrations.",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="how-it-works">
      {/* Visual background details */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16" id="how-it-works-header">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider">
            Simple 4-Step Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
            How LeadNest Powers Your Growths
          </h2>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            Transition from disorganized scraping to a smart, continuous machine. Set up your targeted outbound campaign in under 15 minutes.
          </p>
        </div>

        {/* Visual Workflow Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10" id="how-it-works-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-start bg-gray-50/60 hover:bg-gray-50 p-6 rounded-2xl border border-gray-100 transition-colors"
              >
                {/* Horizontal flow arrow on desktops */}
                {index < 3 && (
                  <div className="hidden lg:flex items-center absolute top-12 -right-6 z-25 text-gray-300">
                    <ArrowRight className="h-5 w-5 animate-pulse" />
                  </div>
                )}

                {/* Number Badge & Main Icon */}
                <div className="flex items-center justify-between w-full mb-6">
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${step.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-mono font-black text-gray-300 tracking-tight">
                    STEP {step.num}
                  </span>
                </div>

                {/* Text Context */}
                <h3 className="text-base font-bold text-gray-950 mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA at the bottom of workflow */}
        <div className="text-center mt-16 bg-gradient-to-r from-indigo-50/60 to-purple-50/40 border border-indigo-100/60 rounded-2xl p-8 max-w-4xl mx-auto">
          <span className="text-sm font-medium text-gray-700">Ready to automate your cold pipelines?</span>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-4">
            <span className="text-sm text-gray-550 font-mono">⏱️ Ready in under 15 minutes</span>
            <div className="h-1 w-1 rounded-full bg-gray-300 hidden sm:block"></div>
            <a
              href="#contact-footer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-600 transition-colors"
            >
              Get Started Risk-Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
