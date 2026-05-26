import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  // Retrieve matching article
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-white text-gray-900 font-sans">
        <Navbar />
        <div className="pt-40 pb-24 text-center max-w-xl mx-auto px-4">
          <h1 className="text-2xl font-black text-gray-950">Article Not Found</h1>
          <p className="text-gray-600 mt-2">The outbound guide or strategic review you are trying to access does not exist or has been relocated.</p>
          <Link
            href="/blog"
            className="mt-6 inline-flex items-center gap-1 bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl font-semibold hover:bg-indigo-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Blog
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />

      {/* Article Detail Canvas */}
      <article className="pt-32 pb-24 relative" id="blog-article-canvas">
        {/* Subtle top decoration */}
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-indigo-50/20 to-transparent pointer-events-none -z-10"></div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          {/* Back Navigation Button */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors uppercase tracking-wider font-mono"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog Directory
            </Link>
          </div>

          {/* Article Header Metadata */}
          <header className="space-y-6 text-left border-b border-gray-100 pb-10 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase bg-indigo-550/10 text-indigo-700 px-3 py-1 rounded-full tracking-wider border border-indigo-500/10">
                {post.category}
              </span>
              <span className="text-xs text-gray-400 font-mono">•</span>
              <span className="text-xs text-gray-550 font-mono flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-gray-400" />
                {post.readingTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-950 leading-[1.15]" id="post-title-header">
              {post.title}
            </h1>

            {/* Author Profile Card */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold tracking-tight border border-gray-100/50 shadow-sm text-sm ${post.author.avatar}`}>
                  MS
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-950">{post.author.name}</h4>
                  <p className="text-xs text-gray-550">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span>Published {post.date}</span>
              </div>
            </div>
          </header>

          {/* Article Body Typography Content */}
          <div 
            className="prose prose-indigo max-w-none text-left text-gray-800 leading-relaxed space-y-6 font-sans"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Strategic Post Action Block */}
          <div className="mt-16 bg-gradient-to-br from-indigo-50 to-purple-50/50 border border-indigo-100 rounded-3xl p-8 sm:p-10 text-left relative overflow-hidden" id="article-cta-box">
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-indigo-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
            
            <div className="relative z-10 max-w-xl">
              <span className="text-xs font-bold text-indigo-700 font-mono uppercase tracking-widest bg-white px-2.5 py-1 rounded-full border border-indigo-100 shadow-sm">
                Deploy LeadNest AI
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950 mt-4 tracking-tight leading-tight">
                Stop Scraping. Start Demoing.
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Connect LeadNest AI to your business, designate your target ideal accounts, and let our intelligent engine deliver 25 highly qualified, validated buyer opportunities straight to your inbox.
              </p>
              
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/#contact-footer"
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm px-5 py-3 font-semibold text-center shadow-lg shadow-indigo-600/10 transition-colors"
                >
                  Schedule Live Pipeline Audit
                </Link>
                <Link
                  href="/blog"
                  className="rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs sm:text-sm px-5 py-3 font-semibold text-center transition-colors"
                >
                  Read Other Strategy Primers
                </Link>
              </div>
            </div>
          </div>

        </div>
      </article>

      <Footer />
    </main>
  );
}
