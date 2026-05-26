"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Search, Clock, ArrowRight, BookOpen, Layers } from "lucide-react";

export default function BlogListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Outbound Strategy", "AI Personalization", "Technical Guides"];

  // Filter blog posts based on query and selected category
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50/50 text-gray-900 font-sans">
      <Navbar />

      {/* Blog directory intro banner */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-indigo-50/30 to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left md:text-center">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider inline-flex items-center gap-1.5 mb-4">
            <BookOpen className="h-3.5 w-3.5" />
            LeadNest Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-3xl mx-auto mb-4">
            Outbound Guides for Lean SaaS Teams
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Actionable strategies and tactical playbooks to turn unstructured cold contacts into predictable calendars. Written by founders, for founders.
          </p>
        </div>
      </section>

      {/* Filters and List */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-150 mb-12">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                <Search className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-255 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-550 focus:ring-1 focus:ring-indigo-550 transition-all shadow-sm"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm border ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Posts Grid Layout */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="blog-listings-grid">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl border border-gray-250 border-b-4 hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Decorative Header Block */}
                  <div className="h-48 bg-gradient-to-tr from-indigo-500/90 to-violet-600/90 p-6 flex flex-col justify-between text-white relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.1),transparent)]"></div>
                    
                    <div className="flex items-center justify-between z-10">
                      <span className="text-[10px] bg-white/20 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold backdrop-blur-sm">
                        {post.category}
                      </span>
                      <span className="text-[11px] font-mono text-indigo-100 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTime}
                      </span>
                    </div>

                    <div className="z-10 mt-6">
                      <p className="text-[10px] text-indigo-200 font-mono font-bold tracking-widest uppercase">
                        SAAS OUTBOUND MANUAL
                      </p>
                      <h3 className="text-lg font-bold tracking-tight line-clamp-2 leading-snug mt-1">
                        {post.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 text-left flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-gray-400 font-medium block mb-2.5">
                        Published {post.date}
                      </span>
                      <p className="text-sm text-gray-600 leading-relaxed font-light mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Author Footer Row */}
                    <div className="pt-5 border-t border-gray-100/80 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2.5">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-[10px] ${post.author.avatar}`}>
                          MS
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-gray-950">{post.author.name}</h4>
                          <p className="text-[10px] text-gray-500">{post.author.role}</p>
                        </div>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gray-950 text-white hover:bg-indigo-600 text-xs px-3.5 py-2 font-bold transition-all shadow-sm"
                      >
                        Read Guide
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-gray-150 rounded-2xl p-8" id="blog-empty-state">
              <p className="text-gray-500 text-sm font-light">No articles match your search keywords or filter pills.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-500"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Inline CTA block inside blog listing */}
          <div className="mt-20 bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-2.5xl p-8 sm:p-10 border border-indigo-500/20 text-left relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-indigo-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-40"></div>
            <div className="max-w-2xl relative z-10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/25 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                OUTBOUND ENGINE
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-4 tracking-tight">
                Struggling with B2B Prospecting Operations?
              </h2>
              <p className="text-indigo-200/80 text-xs sm:text-sm mt-2 leading-relaxed font-light">
                Connect LeadNest AI to your business and schedule your first search sweep. Start delivering validated customer dialogues today.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact-footer"
                  className="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4.5 py-2.5 font-bold transition-colors shadow-sm"
                >
                  Generate 25 Free Leads
                </Link>
                <Link
                  href="/#features"
                  className="text-white hover:text-indigo-300 text-xs font-semibold"
                >
                  Explore Capabilities
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
