"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Smartphone, Cpu, Lightbulb, Users, Zap } from "lucide-react";

const highlights = [
  { icon: <Smartphone className="w-6 h-6" />, title: "Flutter Developer", desc: "Crafting cross-platform mobile apps with seamless UI/UX." },
  { icon: <Code2 className="w-6 h-6" />, title: "Java Developer", desc: "Building robust backend systems and applications." },
  { icon: <Cpu className="w-6 h-6" />, title: "AI Enthusiast", desc: "Exploring machine learning and intelligent applications." },
  { icon: <Zap className="w-6 h-6" />, title: "Quick Learner", desc: "Rapidly adapting to new technologies and frameworks." },
  { icon: <Lightbulb className="w-6 h-6" />, title: "Problem Solver", desc: "Developing efficient solutions to complex technical challenges." },
  { icon: <Users className="w-6 h-6" />, title: "Team Player", desc: "Collaborating effectively to deliver high-quality software." },
];

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-slate-50 dark:bg-slate-900/20">
      <SectionHeading 
        title="About Me" 
        subtitle="I am a dedicated Software Engineering student with a passion for building innovative and impactful software solutions." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {highlights.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
            className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
            <p className="text-slate-500 dark:text-slate-400">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0 }
        }}
        className="mt-16 glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <h3 className="text-2xl font-bold mb-4 text-foreground">My Journey</h3>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
          My journey in software engineering started with a fascination for how things work under the hood. As a current student, I have immersed myself in various aspects of development, finding my sweet spot in mobile application development using Flutter. 
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Beyond mobile apps, I enjoy working with Java, exploring AI technologies, and continuously expanding my skill set. I believe in writing clean, maintainable code and building products that offer a delightful user experience. When I&apos;m not coding, you can find me learning about the latest tech trends or working on exciting personal projects.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
