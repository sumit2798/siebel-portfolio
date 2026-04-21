import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Activity, TrendingUp } from 'lucide-react';

const cases = [
  {
    title: "Enterprise Grade Siebel Dashboard",
    problem: "Sales agents navigating across multiple disparate views to handle customer interactions, slowing down response times.",
    rootCause: "Fragmented UI layers within the existing native Siebel rendering requiring excessive context switching.",
    solution: "Built a Custom Enterprise Grade Siebel Dashboard with Siebel and Open UI framework to consolidate workflows into a single dynamic view.",
    tech: ["Siebel Open UI", "JavaScript", "HTML/CSS"],
    impact: "Translated single tier hierarchies to multiple tiers universally across RODOD and DBX solutions.",
    icon: <Terminal className="w-6 h-6 text-primary" />
  },
  {
    title: "Kafka Customer Interaction Pipeline",
    problem: "Static onboarding workflows failing to utilize staff customer discount matrix efficiently in real time.",
    rootCause: "Lack of real-time communication between Siebel CRM and ERP backend, relying heavily on manual or delayed triggers.",
    solution: "Engineered a dedicated Kafka pipeline to orchestrate event-driven data streaming between CRM and external systems.",
    tech: ["Apache Nifi", "Python Kafka", "MongoDB", "ERP Integration"],
    impact: "Enabled real-time, fruitful customer interaction logging directly bypassing older monolithic bottlenecks.",
    icon: <Activity className="w-6 h-6 text-accent" />
  },
  {
    title: "Bulk Operation Workflow Automation",
    problem: "Day-to-day operations team spending significant manual effort processing orders individually.",
    rootCause: "Order Management systems lacked robust batch operations connected safely to backend logics.",
    solution: "Configured robust Server Side Scripting and RCR jobs to automate bulk ordering processes.",
    tech: ["Siebel eScript", "Workflows", "RCR Jobs"],
    impact: "Successfully automated processing of over 100,000 records per day to make operations run smoothly.",
    icon: <TrendingUp className="w-6 h-6 text-green-400" />
  }
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Enterprise Case Studies</h2>
          <p className="text-textMuted text-lg">Deep dive into complex architectural challenges solved at scale.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((study, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-background rounded-xl p-8 border border-surfaceHover hover:border-primary/50 transition-colors group flex flex-col h-full"
            >
              <div className="bg-surface/50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                {study.icon}
              </div>
              <h3 className="text-xl font-semibold mb-6 flex-grow">{study.title}</h3>
              
              <div className="space-y-4 mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-textMuted">Problem</span>
                  <p className="text-sm mt-1">{study.problem}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-textMuted">Root Cause</span>
                  <p className="text-sm mt-1">{study.rootCause}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-textMuted">Solution</span>
                  <p className="text-sm mt-1">{study.solution}</p>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-surfaceHover">
                <div className="mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-textMuted block mb-2">Impact</span>
                  <p className="text-sm text-primary font-medium">{study.impact}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.tech.map((t, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-surface rounded-md text-textMuted border border-surfaceHover">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
