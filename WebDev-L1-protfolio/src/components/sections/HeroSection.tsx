"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
      {/* Background gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-xl md:text-2xl text-primary font-semibold mb-4 tracking-wide">
              Hello, I&apos;m
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-foreground">
              Manahil Zainab
            </h1>
            <div className="text-2xl md:text-4xl font-semibold mb-6 h-12 text-slate-700 dark:text-slate-300">
              <span className="mr-2">I am a</span>
              <span className="text-gradient font-bold">
                <Typewriter
                  words={[
                    "Software Engineering Student",
                    "Flutter Developer",
                    "Mobile App Developer",
                    "Software Engineer"
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </div>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Passionate Software Engineering student specializing in Flutter, Java, AI applications, and modern software development. I enjoy building clean, scalable, and user-friendly applications.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10">
              <Link href="/resume.pdf" target="_blank">
                <Button variant="primary" className="gap-2">
                  <Download size={18} />
                  Download Resume
                </Button>
              </Link>
              <Link href="#contact">
                <Button variant="secondary" className="gap-2">
                  <Mail size={18} />
                  Contact Me
                </Button>
              </Link>
              <Link href="#projects">
                <Button variant="outline" className="gap-2">
                  View Projects
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center md:justify-start gap-5">
              <Link
                href="https://www.linkedin.com/in/manahil-zainab/"
                target="_blank"
                className="p-3 rounded-full glass text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-all hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} />
              </Link>
              <Link
                href="https://github.com/zainujutt00-max"
                target="_blank"
                className="p-3 rounded-full glass text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-all hover:-translate-y-1"
                aria-label="GitHub"
              >
                <FaGithub size={22} />
              </Link>
              <Link
                href="mailto:zainujutt00@gmail.com"
                className="p-3 rounded-full glass text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-all hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail size={22} />
              </Link>
            </div>
          </motion.div>

          {/* Profile Picture Placeholder */}
          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-4 rounded-full border border-secondary/30" />
              
              {/* Image Container */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/10 glass backdrop-blur-xl p-2">
                <div className="w-full h-full rounded-full bg-[#11130d] flex items-end justify-center overflow-hidden relative">
                  {/* Top gradient mask to blend the flat edge */}
                  <div className="absolute top-0 left-0 w-full h-[25%] bg-gradient-to-b from-[#11130d] via-[#11130d]/80 to-transparent z-20" />
                  <img src="/profile.jpeg" alt="Manahil Zainab" className="w-full h-[92%] object-cover object-top relative z-10" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
