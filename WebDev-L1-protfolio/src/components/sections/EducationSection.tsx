"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

const education = [
  {
    institution: "Riphah International University",
    degree: "Bachelor of Science in Software Engineering",
    date: "2023 – Present",
    description: "Currently pursuing a degree in Software Engineering with a focus on modern software development practices, algorithms, and system design.",
  }
];

const certificates = [
  {
    title: "App Development Internship",
    issuer: "CodeAlpha",
    date: "Recent",
  },
  {
    title: "AI & Digital Skills Internship",
    issuer: "ADFX-SA",
    date: "Recent",
  },
  {
    title: "Future Certifications",
    issuer: "Continuous Learning",
    date: "Ongoing",
  }
];

export function EducationSection() {
  return (
    <SectionWrapper id="education" className="bg-slate-50 dark:bg-slate-900/20">
      <SectionHeading 
        title="Education & Certifications" 
        subtitle="My academic background and professional certifications." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        
        {/* Education */}
        <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <GraduationCap className="text-primary" /> Education
          </h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 }
                }}
                className="glass p-8 rounded-3xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mt-10 -mr-10 pointer-events-none" />
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                  {edu.date}
                </span>
                <h4 className="text-xl font-bold text-foreground mb-1">{edu.degree}</h4>
                <p className="text-lg font-medium text-slate-600 dark:text-slate-300 mb-4">{edu.institution}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-foreground">
            <Award className="text-secondary" /> Certificates
          </h3>
          <div className="space-y-4">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  show: { opacity: 1, x: 0, transition: { delay: index * 0.1 } }
                }}
                className="glass p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-transform group"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground">{cert.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {cert.issuer} &bull; {cert.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
}
