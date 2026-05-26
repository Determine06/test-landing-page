"use client";

import { motion } from "motion/react";
import { Search, Eye, Sparkles, Mail, GitBranch, MessageSquareCode } from "lucide-react";

export default function Features() {
  const featureList = [
    {
      icon: Search,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      title: "Prospect Discovery",
      badge: "ICP Search",
      description: "Define your Ideal Customer Profile and let LeadNest scour billions of web profiles. Discover decision-makers matching your niche in seconds.",
      featurePoints: ["Keyword Semantic Search", "Filter by hiring roles", "SaaS revenue brackets"]
    },
    {
      icon: Eye,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      title: "Intent Signal Detection",
      badge: "Real-time Tracker",
      description: "Detect buyer interest indicators automatically—like specific open tech roles, active technology change logs, and funding upgrades.",
      featurePoints: ["Hiring trigger flags", "Tech-stack migration logs", "Funding level indicators"]
    },
    {
      icon: Sparkles,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      title: "Automated Lead Enrichment",
      badge: "Full Background",
      description: "No more stale datasets. We fetch authentic email addresses, direct dial lines, active corporate software architectures, and LinkedIn URLs.",
      featurePoints: ["Triple-verified contacts", "Active technical architectures", "Social profile tracking"]
    },
    {
      icon: Mail,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
      title: "AI Subject & Copy Personalization",
      badge: "Hyper Relevance",
      description: "Skip boilerplate templates. Our model drafts personal openers and value arguments tied directly to the prospect's real company signals.",
      featurePoints: ["Context-aware hooks", "Localized timing options", "Dynamic value argument shifts"]
    },
    {
      icon: GitBranch,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      title: "Outreach Sequencing",
      badge: "Safe Spacing",
      description: "Coordinate safe multichannel email and social steps over natural delays. Our warm-up domains preserve high sender reputations.",
      featurePoints: ["Multichannel triggers", "Sender reputation shield", "Natural drip delay models"]
    },
    {
      icon: MessageSquareCode,
      iconColor: "text-purple-600 bg-purple-50 border-purple-100",
      title: "Intent Reply Tracking",
      badge: "Smart Inbox",
      description: "Analyze response sentiment in real-time. Automatically tag positive answers, filter out-of-office notes, and transition to meetings.",
      featurePoints: ["AI sentiment detection", "Auto meeting booking", "Clean CRM sync handoffs"]
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="features-header">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider">
            Powerful Feature Suite
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight leading-tight">
            Designed for Outbound Success
          </h2>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            Stop stitching separate scraping files, databases, and mail platforms together. LeadNest does the heavy lifting in one seamless dashboard.
          </p>
        </div>

        {/* Features Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="features-grid">
          {featureList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl border border-gray-150 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Row with Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center border ${feat.iconColor}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-mono text-gray-500 font-bold bg-gray-100 px-2 py-0.5 rounded uppercase">
                      {feat.badge}
                    </span>
                  </div>

                  {/* Feature Info */}
                  <h3 className="text-lg font-bold text-gray-950 mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{feat.description}</p>
                </div>

                {/* Bullets */}
                <div className="border-t border-gray-50 pt-4">
                  <ul className="space-y-2">
                    {feat.featurePoints.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                        <div className="h-1.5 w-1.5 rounded-full bg-indigo-500"></div>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
