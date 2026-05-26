"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "How does LeadNest AI discover real buyer intent signals?",
      answer: "We continuously scan billions of public registries, developer update logs, open job vacancy posts, and specialized corporate profiles. When a target company changes their tech stack, publishes a job description matching a specific pain point, or undergoes seed/series funding, we instantly record this signal. This allows you to outreach at the exact moment they express a high demand for your solution."
    },
    {
      id: 2,
      question: "Is utilizing LeadNest AI fully compliant with GDPR, CCPA, and cold email safety?",
      answer: "Absolutely. Compliance and deliverability are our two highest structural priorities. LeadNest AI only processes public corporate identity markers and professional direct-dial addresses. We do not catalog personal home numbers or sensitive consumer databases. Furthermore, we mandate strict opt-out headers and stagger outbound deliveries dynamically to align closely with natural ISP pacing limit guidelines."
    },
    {
      id: 3,
      question: "Can I sync LeadNest AI leads directly to HubSpot, Salesforce, or other CRMs?",
      answer: "Yes, LeadNest provides one-click native integrations for HubSpot, Salesforce, Pipedrive, and Slack. You can configure custom webhook actions so that once our intelligence detects a warm, positive response sentiment, the lead is immediately forwarded to your actual sales workspace, saving hours of manual data copy processes."
    },
    {
      id: 4,
      question: "How does the AI ensure Outreach drafts sound organic and not like boring bot templates?",
      answer: "Instead of simplistic fill-in-the-blank spreadsheets that sound highly repetitive, our model parses multiple datasets together: your exact ideal client guidelines, the recipient's corporate biography, recent press milestones, and their technical ecosystem. It uses this synthesis to craft completely customized openers and logical value statements designed specifically for each prospect's scenario."
    },
    {
      id: 5,
      question: "Do you offer native domain warmup features to prevent emails going to Spam?",
      answer: "Yes! Every LeadNest subscription includes access to our native Domain Reputation Suite. We configure correct SPF, DKIM, and DMARC credentials for your outbound mailboxes, and gradually space sender volumes up over a automated 21-day ramp. This establishes high sender credibility scores and keeps your messaging safely focused on the prospect's priority inbox folders."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="faq-header">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider inline-flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5" />
            Clear Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            Everything you need to know about the LeadNest outbound engine.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4" id="faq-accordions">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-200 ${
                  isOpen
                    ? "border-indigo-400 bg-indigo-50/10 shadow-sm"
                    : "border-gray-150 hover:border-gray-300 bg-white"
                }`}
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-gray-950 pr-4">
                    {faq.question}
                  </span>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center border transition-colors ${
                    isOpen ? "bg-indigo-600 border-indigo-600 text-white" : "border-gray-200 text-gray-500 hover:text-gray-900 bg-gray-50"
                  }`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100/50 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Interactive Query Box */}
        <div className="mt-12 text-center p-6 border border-gray-100 bg-gray-50/60 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="text-left">
            <h4 className="text-sm font-bold text-gray-950">Have a custom corporate outbound scenario?</h4>
            <p className="text-xs text-gray-550 mt-1">We can build dedicated enrichment APIs for specific ERP and DB platforms.</p>
          </div>
          <a
            href="#contact-footer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gray-950 hover:bg-gray-900 border text-white text-xs px-4 py-2 font-semibold transition-colors shadow-sm"
          >
            Chat with Founders
          </a>
        </div>

      </div>
    </section>
  );
}
