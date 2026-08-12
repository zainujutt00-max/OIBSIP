"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "CodeAlpha",
    role: "App Development Intern",
    date: "Recent",
    skills: ["Flutter", "Mobile UI", "Animations", "Local Storage", "Debugging"],
    description: "Developed and improved mobile applications using Flutter. Focused on creating smooth UI/UX designs, integrating animations, and managing local storage for offline capabilities.",
  },
  {
    company: "ADFX-SA",
    role: "AI & Digital Skills Intern",
    date: "Previous",
    skills: ["AI Prompt Engineering", "Website Development", "Digital Marketing", "Remote Collaboration"],
    description: "Leveraged AI tools for prompt engineering to optimize workflows. Contributed to website development and digital marketing initiatives while collaborating effectively in a remote environment.",
  },
];

const achievements = [
  { label: "Projects Completed", value: 15 },
  { label: "Technologies Learned", value: 20 },
  { label: "Internships", value: 2 },
  { label: "Certifications", value: 2 },
];

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = value / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}</span>;
}

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-slate-50 dark:bg-slate-900/20">
      <SectionHeading 
        title="Experience & Achievements" 
        subtitle="My professional journey and milestones along the way." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        
        {/* Timeline */}
        <div className="lg:col-span-2 relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 }
                }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-[26px] top-1.5 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20" />
                
                <div className="glass p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Briefcase className="w-16 h-16 text-primary" />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                      {exp.date}
                    </span>
                  </div>
                  <h4 className="text-lg font-medium text-slate-600 dark:text-slate-300 mb-4">{exp.company}</h4>
                  
                  <p className="text-slate-500 dark:text-slate-400 mb-6">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Counters */}
        <div className="space-y-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1 }
              }}
              className="glass p-8 rounded-3xl text-center flex flex-col items-center justify-center min-h-[160px]"
            >
              <div className="text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter value={item.value} />+
              </div>
              <div className="text-slate-600 dark:text-slate-300 font-medium">{item.label}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}
