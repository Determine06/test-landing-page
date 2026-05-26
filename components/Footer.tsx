"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, ArrowRight, Shield, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      setSubmitted(true);
      // Timeout reset for demo convenience
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
        setName("");
      }, 7000);
    }
  };

  const productLinks = [
    { label: "ICP Builder", href: "/#features" },
    { label: "Intent Scanners", href: "/#features" },
    { label: "Reputation Guard", href: "/#features" },
    { label: "Enrichment API", href: "/#features" },
  ];

  const companyLinks = [
    { label: "About Us", href: "/" },
    { label: "Success Stories", href: "/#reviews" },
    { label: "Latest Blog", href: "/blog" },
    { label: "Terms of Service", href: "/" },
  ];

  return (
    <footer className="bg-gray-950 text-gray-450 border-t border-gray-905 pt-20 pb-12 relative z-10" id="contact-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: high fidelity CTA Form to capture pipeline demands */}
        <div className="bg-gradient-to-br from-indigo-950 to-indigo-900 rounded-3xl p-8 sm:p-12 border border-indigo-500/10 shadow-2xl overflow-hidden mb-16 relative">
          {/* Subtle background glow */}
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-indigo-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
            <div className="lg:col-span-6">
              <span className="text-xs uppercase tracking-widest font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 border border-indigo-500/20 rounded-full">
                Get Early Access
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 tracking-tight leading-snug">
                Scale Your Outbound Pipeline Today
              </h3>
              <p className="text-indigo-200/80 text-sm mt-3 leading-relaxed max-w-lg">
                Book a free demo profile below. Our founding team will manually analyze your ICP and deliver 25 highly enriched warm leads absolutely free.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-indigo-300">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" />
                  No credit card necessary
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" />
                  GDPR & CAN-SPAM safe
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-black/20 p-6 sm:p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
              {!submitted ? (
                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="footer-name-field" className="block text-[11px] font-mono font-bold uppercase text-gray-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="footer-name-field"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Marcus Sterling"
                        className="w-full bg-gray-900 border border-gray-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="footer-email-field" className="block text-[11px] font-mono font-bold uppercase text-gray-400 mb-1.5">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        id="footer-email-field"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marcus@yourstart.com"
                        className="w-full bg-gray-900 border border-gray-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center gap-2 justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors cursor-pointer"
                  >
                    Claim 25 Free Leads
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-[10px] text-gray-500 text-center font-mono">
                    By submitting, you agree to receive pilot reports and analytics updates.
                  </p>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/30">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Pipeline Scan Scheduled!</h4>
                    <p className="text-xs text-indigo-200/80 mt-1 max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{name}</strong>. {"We're"} assembling your ICP report for <span className="text-white font-mono">{email}</span>. A founding partner will reach out within 2 hours.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Middle Segment: site map navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gray-900 pb-16 pt-4 text-left">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Layers className="h-4.5 w-4.5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                LeadNest <span className="text-indigo-400">AI</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-sm font-light">
              Autonomous B2B pipeline generation infrastructure for fast-growing SaaS companies. We replace manual spreadsheets with intent-driven AI cold personalization.
            </p>
          </div>

          {/* Product links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-gray-400 mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-550 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-gray-400 mb-4">
              Company Context
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-555 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Segment: legal disclaimer and credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-650" id="legal-footer">
          <p>© 2026 LeadNest AI Inc. All rights reserved. Built for B2B pipeline growth.</p>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-650">
            <Shield className="h-3.5 w-3.5 text-gray-700" />
            <span>GDPR Secure Dataspaces Hub</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
