import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Staff Consultant",
    company: "Oracle",
    period: "August 2023 - Present",
    impact: [
      "Built a Custom Enterprise Grade Siebel Dashboard with Siebel and Open UI framework to handle multiple views dynamically.",
      "Engineered a Java Business Based Service (JBS) to execute SQL transactions directly from Siebel.",
      "Integrated Siebel with AI services (GSAT, Image Extraction) and developed secure AES-256 OTP authentication.",
      "Built comprehensive outbound/inbound REST APIs and configured major telco-modules (Order, Loyalty, Service Request)."
    ]
  },
  {
    role: "System Engineer",
    company: "TCS",
    period: "May 2021 - August 2023",
    impact: [
      "Created an integration logic connecting CRM with ERP for onboarding staff customers with discount matrices.",
      "Engineered an Apache Kafka Pipeline leveraging Python and MongoDB to improve real-time Customer Interaction data flows.",
      "Developed Bulk Ordering Processes via RCR jobs, processing over 100,000 records daily for smooth operations.",
      "Customized Siebel Open UI and provided comprehensive L1 to L3 production support."
    ]
  }
];

const Timeline = () => {
  return (
    <section id="experience" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold tracking-tight mb-16 text-center">Career Impact</h2>
        
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                <div className="md:col-span-1 mb-4 md:mb-0 md:text-right">
                  <div className="text-sm font-bold text-primary">{exp.period}</div>
                  <div className="text-xs text-textMuted uppercase tracking-wider mt-1">{exp.company}</div>
                </div>
                
                <div className="md:col-span-3 pb-8 md:pl-8 md:border-l border-surfaceHover relative">
                  {/* Timeline Node */}
                  <div className="absolute left-0 top-0 -translate-x-[5px] translate-y-1 w-[10px] h-[10px] rounded-full bg-surface border-2 border-primary hidden md:block"></div>
                  
                  <h3 className="text-xl font-semibold mb-4 text-textMain">{exp.role}</h3>
                  <ul className="space-y-3">
                    {exp.impact.map((item, i) => (
                      <li key={i} className="text-sm text-textMuted flex items-start">
                        <span className="text-primary mr-2 mt-1">▹</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
