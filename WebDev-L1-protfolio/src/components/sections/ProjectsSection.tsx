"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

const projects = [
  {
    title: "Hostel Roommate Matching System",
    description: "A mobile application designed to help university students find compatible roommates based on preferences, habits, and lifestyle choices.",
    image: "/project_roommate.png",
    tags: ["Flutter", "Firebase", "Dart"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
  {
    title: "Employee Portal",
    description: "A comprehensive web-based portal for managing employee records, attendance, and leave requests with an intuitive dashboard.",
    image: "/project_employee.png",
    tags: ["HTML/CSS", "JavaScript", "Node.js", "Express"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
  {
    title: "AI Air Drawing System",
    description: "An innovative computer vision application that tracks hand gestures allowing users to draw in the air without physical tools.",
    image: "/project_ai_draw.png",
    tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
  {
    title: "Car Racing Game",
    description: "A 3D car racing game with realistic physics, multiple tracks, and an engaging user interface.",
    image: "/project_car_game.png",
    tags: ["Unity", "C#", "3D Modeling"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
  {
    title: "Library Management System",
    description: "A desktop application for tracking book inventory, issuing books to members, and managing late fees.",
    image: "/project_library.jpg",
    tags: ["C++", "File Handling", "OOP"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
  {
    title: "Cinema Ticket Reservation System",
    description: "Complete software engineering documentation for a scalable and secure cinema ticketing platform.",
    image: "/project_cinema.jpg",
    tags: ["System Design", "UML", "Documentation", "Software Engineering"],
    github: "https://github.com/zainujutt00-max",
    demo: "#",
  },
];

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading 
        title="Featured Projects" 
        subtitle="A selection of my best work across mobile, web, and software development." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 }
            }}
            className="glass rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300"
          >
            {/* Image Container */}
            <div className="relative h-56 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-slate-600">
                <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <Link 
                  href={project.github} 
                  target="_blank"
                  className="p-3 bg-white text-black rounded-full hover:bg-primary hover:text-white transition-colors"
                  aria-label="GitHub Repository"
                >
                  <FaGithub size={20} />
                </Link>
                {project.demo !== "#" && (
                  <Link 
                    href={project.demo} 
                    target="_blank"
                    className="p-3 bg-white text-black rounded-full hover:bg-primary hover:text-white transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={20} />
                  </Link>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 flex-1 text-sm leading-relaxed">
                {project.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="text-xs font-medium px-2.5 py-1 bg-primary/10 text-primary rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Links below tags for accessibility if hover fails */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 lg:hidden">
                <Link href={project.github} className="text-sm font-medium flex items-center gap-1 hover:text-primary transition-colors">
                  <FaGithub size={16} /> Code
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
