"use client";

import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 py-12 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold tracking-tighter mb-2">
              Manahil<span className="text-primary">.</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs">
              Software Engineering Student & Flutter Developer building beautiful applications.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/zainujutt00-max"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/manahil-zainab/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </Link>
            <Link
              href="mailto:zainujutt00@gmail.com"
              className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Manahil Zainab. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
