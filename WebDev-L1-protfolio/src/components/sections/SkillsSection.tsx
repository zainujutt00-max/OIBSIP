"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "C++", level: 85 },
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "SQL", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 90 },
      { name: "Firebase", level: 85 },
      { name: "SQFLite", level: 80 },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML/CSS", level: 90 },
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 70 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    title: "Tools & IDEs",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Android Studio & VS Code", level: 95 },
      { name: "Figma & Canva", level: 85 },
      { name: "Jira & ClickUp", level: 80 },
    ],
  },
];

const aiTools = ["ChatGPT", "Claude AI", "GitHub Copilot", "Midjourney"];

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading 
        title="Technical Skills" 
        subtitle="A comprehensive overview of my technical expertise, programming languages, frameworks, and tools." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              show: { opacity: 1, scale: 1 }
            }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground">{category.title}</h3>
            <div className="space-y-6">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                    <span className="text-sm text-slate-500">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      className="h-full bg-gradient-primary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0 }
        }}
        className="mt-8 glass p-8 rounded-3xl"
      >
        <h3 className="text-2xl font-bold mb-6 text-foreground text-center md:text-left">AI Tools</h3>
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          {aiTools.map((tool) => (
            <div 
              key={tool}
              className="px-6 py-3 rounded-full bg-primary/10 text-primary font-medium border border-primary/20 hover:bg-primary hover:text-white transition-colors cursor-default"
            >
              {tool}
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
