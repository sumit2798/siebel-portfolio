import React, { useState, useEffect } from 'react';
import { ChevronRight, Database, Server, Workflow } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const titles = [
  "Siebel Developer",
  "Java Developer",
  "Python Developer",
  "Data Analyst",
  "Cloud Engineer"
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-4">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-surface border border-surfaceHover mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-medium text-textMuted tracking-wide uppercase">Available for new opportunities</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 flex flex-col gap-2">
            <span>Sumit Patnaik</span>
            <span className="h-[1.3em] overflow-hidden block relative">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={titleIndex}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent pb-2 w-full"
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-textMuted mb-10 max-w-2xl leading-relaxed">
            Experienced and certified professional with a strong background in Siebel CRM, Java, and modern cloud technologies. Proven ability to manage end-to-end enterprise implementations and contribute to critical OSS/BSS solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#case-studies"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20"
            >
              View Case Studies
              <ChevronRight className="ml-2 h-4 w-4" />
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-surfaceHover text-base font-medium rounded-md text-textMain bg-surface hover:bg-surfaceHover transition-colors"
            >
              Let's Talk Architecture
            </a>
          </div>
        </motion.div>
      </div>

      {/* Abstract Background Elements */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 hidden lg:block"></div>
    </section>
  );
};

export default Hero;
