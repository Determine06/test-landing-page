"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Play, Sparkles, Mail, Database, Bot, TrendingUp, Users, Target } from "lucide-react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"prospect" | "outreach" | "campaign">("prospect");

  // Cycle through mockup tabs to make it feel alive
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        if (prev === "prospect") return "outreach";
        if (prev === "outreach") return "campaign";
        return "prospect";
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleManualTabChange = (tab: "prospect" | "outreach" | "campaign") => {
    setActiveTab(tab);
  };

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-indigo-50/40 via-white to-white" id="top">
      {/* Background visual graphics */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-indigo-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute top-1/3 -right-48 w-96 h-96 bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-blue-100/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Header Left */}
          <div className="lg:col-span-5 flex flex-col items-start text-left" id="hero-text-container">
            {/* Eye-brow badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold text-indigo-700 mb-6 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
              <span>Free Public Beta • Automated Cold Pipeline Engine</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6"
            >
              Turn Cold Outreach Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Warm Conversations</span> On Autopilot
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl"
            >
              LeadNest AI scans high-intent signals, enriches company profiles, and builds custom multichannel sequences tailored to actual buyer pain points. Spend your time demoing, not scraping list sheets.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8"
              id="hero-ctas"
            >
              <Link
                href="/#contact-footer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact-footer")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-600/10 hover:bg-indigo-500 hover:shadow-indigo-600/20 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center"
              >
                Create Free Account
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/#features"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 justify-center rounded-xl bg-white border border-gray-200 hover:border-gray-300 px-6 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 hover:-translate-y-0.5 active:translate-y-0 shadow-sm transition-all"
              >
                <Play className="h-4 w-4 text-indigo-600 fill-indigo-600" />
                Explore Platform Features
              </Link>
            </motion.div>

            {/* Mini proofs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-x-8 gap-y-2 border-t border-gray-100 pt-6 w-full"
            >
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0" />
                <span>ICP Matcher setup in 5 mins</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Mockup Panel Right */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="hero-mockup-wrapper">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-gray-900 rounded-2xl shadow-2xl shadow-indigo-950/20 border border-gray-800 p-1.5 relative w-full overflow-hidden"
            >
              {/* Header of mockup */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-850">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500"></div>
                  <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                  <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                  <span className="text-[11px] text-gray-500 font-mono ml-3">prospect-scanner-v3.2</span>
                </div>
                <div className="flex bg-gray-950 rounded-lg p-1 border border-gray-800">
                  <button
                    onClick={() => handleManualTabChange("prospect")}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                      activeTab === "prospect" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    1. Prospect Match
                  </button>
                  <button
                    onClick={() => handleManualTabChange("outreach")}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                      activeTab === "outreach" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    2. AI Sequence Draft
                  </button>
                  <button
                    onClick={() => handleManualTabChange("campaign")}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                      activeTab === "campaign" ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    3. Live Stats
                  </button>
                </div>
              </div>

              {/* Dynamic Mockup Screens */}
              <div className="bg-gray-950 p-6 min-h-[360px] flex flex-col justify-between text-left">
                <AnimatePresence mode="wait">
                  {activeTab === "prospect" && (
                    <motion.div
                      key="prospect-mock"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {/* Search Bar / Filter Indicator */}
                      <div className="flex items-center justify-between bg-gray-900/60 rounded-lg px-4 py-2 border border-gray-800 text-xs">
                        <div className="flex items-center gap-2 text-gray-300">
                          <Target className="h-4.5 w-4.5 text-indigo-400" />
                          <span>Searching ICP: <strong className="text-white">B2B SaaS Growth Lead</strong></span>
                        </div>
                        <span className="text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] animate-pulse">Scanning Live</span>
                      </div>

                      {/* Lead List Card */}
                      <div className="bg-gradient-to-r from-gray-900 to-indigo-950/20 rounded-xl p-5 border border-indigo-500/20 relative">
                        <div className="absolute top-4 right-4 bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3 text-indigo-400" />
                          98% Core Match
                        </div>

                        <div className="flex gap-4 items-start">
                          <div className="h-12 w-12 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center justify-center font-bold text-lg">
                            SJ
                          </div>
                          <div>
                            <h3 className="text-white font-semibold text-lg">Sarah Jenkins</h3>
                            <p className="text-gray-400 text-xs sm:text-sm">Head of Growth at <span className="text-indigo-400 font-medium">ClearFlow Cloud</span></p>
                            <div className="flex flex-wrap items-center gap-2 mt-2.5">
                              <span className="text-[10px] bg-gray-800 text-gray-300 px-2 py-0.5 rounded font-mono">B2B SaaS</span>
                              <span className="text-[10px] bg-gray-800 text-gray-300 px-2 py-0.5 rounded font-mono">20-50 Employees</span>
                              <span className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20 font-mono">Series A</span>
                            </div>
                          </div>
                        </div>

                        {/* Technical context matching */}
                        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-gray-800/80 text-xs">
                          <div>
                            <span className="text-gray-500 block mb-1">Tech Stack Enriched</span>
                            <span className="font-mono text-gray-300">Stripe, Next.js, Segment, HubSpot</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block mb-1">Intent Signal Trigger</span>
                            <span className="text-indigo-300 font-semibold flex items-center gap-1">
                              <Sparkles className="h-3 w-3 text-indigo-400 animate-pulse" />
                              Hiring 3 Account Executives
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] text-gray-500 text-center font-mono">
                        💡 LeadNest enriched profiles pull social logs, fundraising, and 8+ secret corporate signals.
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "outreach" && (
                    <motion.div
                      key="outreach-mock"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-lg py-2 px-3 text-xs text-gray-300">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4.5 w-4.5 text-indigo-400" />
                          <span>Personalization Engine: <span className="text-white">Active (Surgical Hook)</span></span>
                        </div>
                        <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/40">Highly Warm</span>
                      </div>

                      {/* Email Composer Window */}
                      <div className="bg-gray-900 rounded-lg p-4 border border-gray-850 text-xs sm:text-sm font-sans">
                        <div className="space-y-2 pb-3 border-b border-gray-800/80 text-xs text-gray-400">
                          <div><span className="text-gray-600">To:</span> <span className="text-white">sarah.jenkins@clearflow.io</span></div>
                          <div><span className="text-gray-600">Company:</span> <span className="text-gray-300">ClearFlow Cloud</span></div>
                          <div><span className="text-gray-600">Subject:</span> <span className="text-indigo-400 font-medium font-sans">Leveling up pipeline for {"ClearFlow's"} new sales expansion</span></div>
                        </div>

                        <div className="pt-3 text-gray-300 leading-relaxed font-sans space-y-2">
                          <p>Hi Sarah,</p>
                          <p>
                            I noticed ClearFlow is expanding the sales branch and hiring AEs recently. Congrats on the growth!
                          </p>
                          <p>
                            Given your current tech stack includes <span className="text-white bg-indigo-500/10 px-1 py-0.5 rounded border border-indigo-500/20 font-mono text-xs">Stripe</span> and <span className="text-white bg-indigo-500/10 px-1 py-0.5 rounded border border-indigo-500/20 font-mono text-xs">Next.js</span>, I suspect keeping high conversion on early demos holds priority.
                          </p>
                          <p>We built LeadNest to deliver continuous pipelines tailored exactly around this signal. Worth a brief look next Tuesday?</p>
                          <p className="text-gray-500">— Outbound draft completed in 1.2s</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "campaign" && (
                    <motion.div
                      key="campaign-mock"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Global Campaign Status</span>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-mono border border-emerald-500/20 px-2 py-0.5 rounded">Deliverability: 99.4% Secure</span>
                      </div>

                      {/* Numbers Row */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
                          <span className="text-gray-550 block text-[10px] uppercase font-semibold">Leads Enriched</span>
                          <span className="text-lg sm:text-2xl font-bold text-white font-mono mt-1 block">4,812</span>
                          <span className="text-[9px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
                            <TrendingUp className="h-2.5 w-2.5" /> +14.2% this wk
                          </span>
                        </div>
                        <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
                          <span className="text-gray-550 block text-[10px] uppercase font-semibold">Average Open Rate</span>
                          <span className="text-lg sm:text-2xl font-bold text-indigo-400 font-mono mt-1 block">72.4%</span>
                          <span className="text-[9px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
                            <TrendingUp className="h-2.5 w-2.5" /> Benchmark x3
                          </span>
                        </div>
                        <div className="bg-gray-900/60 p-3 rounded-lg border border-gray-800">
                          <span className="text-gray-550 block text-[10px] uppercase font-semibold">Action Rate</span>
                          <span className="text-lg sm:text-2xl font-bold text-emerald-400 font-mono mt-1 block">28.5%</span>
                          <span className="text-[9px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
                            <TrendingUp className="h-2.5 w-2.5" /> Demo Booker Peak
                          </span>
                        </div>
                      </div>

                      {/* Recent Activities */}
                      <div className="bg-gray-900/40 border border-gray-850 rounded-lg p-3">
                        <span className="text-[11px] font-semibold text-gray-400 block mb-2">Live Outreach Campaign Timeline</span>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between text-gray-300">
                            <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-indigo-400" /> Drafted outreach for <strong className="text-white">Apex Infotech</strong></span>
                            <span className="text-gray-500 font-mono text-[10px]">Just Now</span>
                          </div>
                          <div className="flex items-center justify-between text-gray-300">
                            <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> <span className="text-white font-semibold">David Wu</span> booked a demo slot</span>
                            <span className="text-gray-500 font-mono text-[10px]">14 mins ago</span>
                          </div>
                          <div className="flex items-center justify-between text-gray-300">
                            <span className="flex items-center gap-2 font-light"><Users className="h-3.5 w-3.5 text-blue-400" /> Discovered 12 leads matches at <strong className="text-white">StellarHQ</strong></span>
                            <span className="text-gray-500 font-mono text-[10px]">1 hr ago</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Dashboard Control Indicator Footer */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-900 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Database className="h-3 w-3 text-indigo-400" />
                    <span>Connected to CRM and Domain Warmers</span>
                  </div>
                  <span>Secured by LeadNest AI</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
