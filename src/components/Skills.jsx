import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "CRM & Cloud",
    skills: ["Siebel IP2021", "Siebel IP2024", "Visual Builder / OJET", "Cloud Infrastructure", "Open UI"]
  },
  {
    title: "Programming & Backend",
    skills: ["Java (JBS)", "Python", "Embedded C", "REST APIs", "Microservices"]
  },
  {
    title: "Data & Systems",
    skills: ["Oracle DB", "Kafka", "Data Science", "Machine Learning", "Vector Database", "Apache Nifi"]
  },
  {
    title: "Integration & Architecture",
    skills: ["REST/SOAP", "EAI", "JDBC", "Kafka Pipeline", "Jenkins / OSS"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-surface border-t border-surfaceHover">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight mb-12">Technical Expertise</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-background rounded-xl p-6 border border-surfaceHover"
            >
              <h3 className="text-lg font-semibold mb-4 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-surface rounded-md text-sm text-textMuted border border-surfaceHover hover:border-primary/30 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
