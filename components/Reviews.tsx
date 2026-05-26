"use client";

import { motion } from "motion/react";
import { Star, Quote, Shield } from "lucide-react";

export default function Reviews() {
  const testimonials = [
    {
      name: "Liam Henderson",
      role: "Founder & CEO, SyncRoute API",
      avatarBg: "bg-emerald-600 text-white",
      initials: "LH",
      quote: "Before LeadNest AI, we employed two virtual assistants to scrape email address lists, and our direct campaign deliverability was awful. With LeadNest, we set up our ideal customer stack variables and booked 14 discovery calls in our very first fortnight entirely on autopilot.",
      rating: 5,
      impact: "14 booked calls in 14 days"
    },
    {
      name: "Evelyn Vasquez",
      role: "Head of Growth, DevHub Platform",
      avatarBg: "bg-blue-600 text-white",
      initials: "EV",
      quote: "Traditional cold outbound platforms perform incredibly poorly today. LeadNest transitions you to high relevance. Our reply rates spiked to 28.5% because the AI structures outreach based on direct intent triggers, like when prospects post active job vacancies for engineering targets.",
      rating: 5,
      impact: "28.5% reply rate growth"
    },
    {
      name: "David Novak",
      role: "Technical Co-Founder, CloudKnot System",
      avatarBg: "bg-indigo-600 text-white",
      initials: "DN",
      quote: "As an engineering founder, cold outreach felt highly uncomfortable. LeadNest AI completely changed that. It automates the research, validates email servers, and authors precise opening hooks that sound exactly like an active teammate. Truly indispensable tech.",
      rating: 5,
      impact: "3.2x total pipeline size"
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="reviews-header">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider">
            SaaS Growth Metrics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight leading-tight">
            Credible Results From Serious Teams
          </h2>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            See how early-stage and growing B2B SaaS teams are shifting cold data lists into predictable outreach engines.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="reviews-grid">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl border border-gray-150 p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between relative"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-8 text-gray-100/80 pointer-events-none">
                <Quote className="h-10 w-10 fill-current" />
              </div>

              <div>
                {/* 5-Star Ratings */}
                <div className="flex items-center gap-1 mb-5" id={`stars-${index}`}>
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed italic mb-6">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Author Row */}
              <div className="border-t border-gray-100 pt-6 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold text-sm tracking-tight ${test.avatarBg} shadow-sm border border-gray-100`}>
                    {test.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-950">{test.name}</h4>
                    <p className="text-xs text-gray-550">{test.role}</p>
                  </div>
                </div>

                {/* Impact Key Badge */}
                <div className="flex flex-col items-end text-right">
                  <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-widest font-mono">IMPACT</span>
                  <span className="text-xs font-bold text-gray-800 mt-0.5">{test.impact}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Badge */}
        <div className="flex items-center justify-center gap-3 mt-16 text-xs text-gray-500 font-medium">
          <Shield className="h-4 w-4 text-indigo-500" />
          <span>Double-blind GDPR compliant verification network checks</span>
        </div>

      </div>
    </section>
  );
}
