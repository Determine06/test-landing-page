"use client";

import { motion } from "motion/react";
import { Award, Zap, Building, Sparkles } from "lucide-react";

export default function SocialProof() {
  const logos = [
    { name: "Symmetric", icon: Zap },
    { name: "DevLayer", icon: Award },
    { name: "Syntax", icon: Sparkles },
    { name: "LogiCore", icon: Building },
  ];

  const stats = [
    { value: "4.2M+", label: "Leads Scanned Daily" },
    { value: "72.4%", label: "Average Reply Rate" },
    { value: "$12M+", label: "Pipeline Generated" },
    { value: "180+", label: "SaaS Teams Growing" },
  ];

  return (
    <section className="bg-white py-12 border-y border-gray-100 relative z-10" id="social-proof">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-center">
          
          {/* Fictional Logos Column */}
          <div className="lg:col-span-5 text-left" id="social-logos-container">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Trusted by early-stage tech teams at
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {logos.map((logo) => {
                const Icon = logo.icon;
                return (
                  <div
                    key={logo.name}
                    className="flex items-center gap-1.5 text-gray-400 hover:text-gray-900 transition-colors duration-200"
                  >
                    <Icon className="h-4.5 w-4.5 text-gray-300" />
                    <span className="font-sans font-bold text-sm tracking-tight">{logo.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-7" id="social-stats-container">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`pt-4 sm:pt-0 ${idx > 0 ? "sm:pl-6" : ""}`}
                >
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold text-indigo-600 tracking-tight leading-none mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-gray-500 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
