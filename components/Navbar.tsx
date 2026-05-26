"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowRight, Layers } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Detect scroll to style Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  // Navigation Links definition
  const navItems = [
    { label: "Home", href: "/", isAnchor: true, targetId: "top" },
    { label: "Features", href: "/#features", isAnchor: true, targetId: "features" },
    { label: "Reviews", href: "/#reviews", isAnchor: true, targetId: "reviews" },
    { label: "Blog", href: "/blog", isAnchor: false },
    { label: "FAQ", href: "/#faq", isAnchor: true, targetId: "faq" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: typeof navItems[0]) => {
    if (item.isAnchor && isHome) {
      e.preventDefault();
      setIsOpen(false);
      const element = document.getElementById(item.targetId || "");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else if (item.targetId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (item.isAnchor && !isHome) {
      e.preventDefault();
      setIsOpen(false);
      router.push(`/${item.href}`);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform duration-200">
              <Layers className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-gray-900 leading-none">
                LeadNest <span className="text-indigo-600">AI</span>
              </span>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold mt-0.5">
                Outbound Engine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8" id="desktop-nav-links">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                  pathname === item.href || (item.label === "Home" && pathname === "/")
                    ? "text-indigo-600"
                    : "text-gray-600"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4" id="desktop-nav-cta">
            <Link
              href="/#features"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Learn More
            </Link>
            <Link
              href="/#contact-footer"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  document.getElementById("contact-footer")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center gap-1.5 justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 hover:shadow-indigo-600/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
            >
              Get Free Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden" id="mobile-menu-trigger">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-gray-50 focus:outline-none transition-all"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-nav-panel"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen border-b border-gray-100 bg-white" : "max-h-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                pathname === item.href || (item.label === "Home" && pathname === "/")
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3 px-3">
            <Link
              href="/#contact-footer"
              onClick={(e) => {
                setIsOpen(false);
                if (isHome) {
                  e.preventDefault();
                  document.getElementById("contact-footer")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex w-full items-center gap-2 justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-505 transition-all"
            >
              Get Free Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
