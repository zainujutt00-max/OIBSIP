"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, CheckCircle, XCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const contactInfo = [
  { icon: <Mail />, title: "Email", value: "zainujutt00@gmail.com", href: "mailto:zainujutt00@gmail.com" },
  { icon: <Phone />, title: "Phone", value: "03284817593", href: "tel:03284817593" },
  { icon: <MapPin />, title: "Location", value: "Pakistan", href: null },
];

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace these with your actual EmailJS credentials
    const serviceId = "YOUR_SERVICE_ID";
    const templateId = "YOUR_TEMPLATE_ID";
    const publicKey = "YOUR_PUBLIC_KEY";

    if (serviceId === "YOUR_SERVICE_ID") {
      // Simulation for demo purposes if keys aren't set
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus("success");
        if (formRef.current) formRef.current.reset();
        setTimeout(() => setSubmitStatus("idle"), 5000);
      }, 1500);
      return;
    }

    if (formRef.current) {
      emailjs
        .sendForm(serviceId, templateId, formRef.current, {
          publicKey: publicKey,
        })
        .then(
          () => {
            setIsSubmitting(false);
            setSubmitStatus("success");
            if (formRef.current) formRef.current.reset();
            setTimeout(() => setSubmitStatus("idle"), 5000);
          },
          (error) => {
            console.error("FAILED...", error.text);
            setIsSubmitting(false);
            setSubmitStatus("error");
            setTimeout(() => setSubmitStatus("idle"), 5000);
          }
        );
    }
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeading 
        title="Get In Touch" 
        subtitle="Have a project in mind or want to collaborate? Feel free to reach out!" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
        
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 }
                }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-500">{info.title}</h4>
                  {info.href ? (
                    <a href={info.href} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-lg font-medium text-foreground">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 }
            }}
            className="pt-8 border-t border-slate-200 dark:border-slate-800"
          >
            <h4 className="text-lg font-bold mb-4 text-foreground">Follow Me</h4>
            <div className="flex gap-4">
              <Link
                href="https://github.com/zainujutt00-max"
                target="_blank"
                className="p-3 rounded-full glass hover:-translate-y-1 hover:text-primary transition-all text-slate-600 dark:text-slate-300"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/manahil-zainab/"
                target="_blank"
                className="p-3 rounded-full glass hover:-translate-y-1 hover:text-primary transition-all text-slate-600 dark:text-slate-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: 20 },
            show: { opacity: 1, x: 0 }
          }}
          className="lg:col-span-3 glass p-8 rounded-3xl"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="user_name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow text-foreground"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="user_email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Email</label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow text-foreground"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow text-foreground"
                placeholder="How can I help you?"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow resize-none text-foreground"
                placeholder="Write your message here..."
              />
            </div>

            <Button 
              type="submit" 
              className="w-full sm:w-auto gap-2" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </Button>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mt-4 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <CheckCircle size={20} />
                <span>Your message has been sent successfully!</span>
              </div>
            )}
            {submitStatus === "error" && (
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mt-4 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <XCircle size={20} />
                <span>Oops! Something went wrong. Please try again.</span>
              </div>
            )}
          </form>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}
