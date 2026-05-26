"use client";

import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";

export default function BlogPreview() {
  const post = BLOG_POSTS[0];

  return (
    <section className="py-24 bg-white" id="blog-preview-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16" id="blog-preview-header">
          <div className="text-left max-w-2xl">
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 uppercase tracking-wider inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              Founder Insights
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
              Latest from the LeadNest Blog
            </h2>
            <p className="text-lg text-gray-600 mt-3 leading-relaxed">
              Read practical, founder-focused advice on B2B outbound, pipeline generation, and sales alignment.
            </p>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-500 mt-6 md:mt-0 transition-all font-mono uppercase tracking-wider"
          >
            Go To Blog Directory
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Featured Blog Post Card */}
        <div className="max-w-4xl mx-auto" id="featured-post-container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-50/50 hover:bg-gray-50 rounded-3xl border border-gray-150 p-6 sm:p-10 transition-colors shadow-sm flex flex-col md:flex-row gap-8 items-stretch"
          >
            {/* Visual Thumbnail Column */}
            <div className="w-full md:w-5/12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 flex flex-col justify-between text-white relative overflow-hidden min-h-[200px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent)] pointer-events-none"></div>
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] bg-white/20 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold backdrop-blur-sm">
                  {post.category}
                </span>
                <span className="text-[11px] font-mono text-indigo-100 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <div className="space-y-2 mt-8">
                <p className="text-sm font-mono text-indigo-200 uppercase tracking-widest leading-none font-bold">
                  B2B SaaS STRATEGY
                </p>
                <h4 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                  Why Outbound Fails Early Teams
                </h4>
              </div>
            </div>

            {/* Read Context details Column */}
            <div className="w-full md:w-7/12 flex flex-col justify-between text-left">
              <div className="space-y-4">
                <span className="text-xs font-mono text-gray-500 font-semibold">
                  Published {post.date}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-950 hover:text-indigo-600 transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                  {post.excerpt}
                </p>
              </div>

              {/* Author and Action Row */}
              <div className="border-t border-gray-100 pt-6 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs ${post.author.avatar}`}>
                    MS
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-950">{post.author.name}</h4>
                    <p className="text-[11px] text-gray-550">{post.author.role}</p>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 justify-center rounded-xl bg-gray-900 px-4 py-2 text-xs font-bold text-white hover:bg-gray-800 transition-colors"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
