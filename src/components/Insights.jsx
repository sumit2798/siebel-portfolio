import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const articles = [
  {
    title: "High-Throughput Bulk Ordering in Siebel CRM",
    summary: "Exploring a Proof of Concept utilizing Kafka & Virtual Threads to drastically improve bulk transaction pipeline constraints in telco architectures.",
    date: "Dec 30, 2025",
    readTime: "Technical Concept",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  },
  {
    title: "Vector Database - Introduction",
    summary: "Starting a series on Vector architectures and how AI models and systems natively understand and map high-dimensional data.",
    date: "Dec 26, 2025",
    readTime: "Part 1 of 4",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  },
  {
    title: "Vector - Schemas and Mistakes",
    summary: "How to properly design vector and metadata schemas, and common structural mistakes engineering teams make when integrating vector indices.",
    date: "Dec 27, 2025",
    readTime: "Part 2 of 4",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  },
  {
    title: "Vector - AI Understanding",
    summary: "Explaining three fundamental concepts that are often mentioned but rarely explained properly regarding AI context mapping.",
    date: "Dec 27, 2025",
    readTime: "Part 3 of 4",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  },
  {
    title: "Vector - Where and how?",
    summary: "The final part of the vector series discussing the exact infrastructural placement: Where do vectors actually sit within an enterprise stack?",
    date: "Dec 27, 2025",
    readTime: "Part 4 of 4",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  },
  {
    title: "Utilizing OJET Component in Siebel",
    summary: "Strategic approaches, informational guides, and workarounds for rendering Oracle JET (OJET) elements effectively inside a Siebel UI structure.",
    date: "Nov 15, 2025",
    readTime: "Architecture",
    link: "https://www.linkedin.com/in/sumit2798/recent-activity/articles/"
  }
];

const Insights = () => {
  return (
    <section id="insights" className="py-24 bg-background border-t border-surfaceHover">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Deep Technical Insights</h2>
          <p className="text-textMuted text-lg">Writings on system design, database internals, and CRM performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.a 
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group cursor-pointer block"
            >
              <div className="h-full bg-surface rounded-xl p-6 border border-surfaceHover group-hover:border-primary/50 transition-all flex flex-col hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-center space-x-2 text-xs text-textMuted mb-4">
                  <BookOpen className="w-4 h-4" />
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
                <p className="text-sm text-textMuted flex-grow leading-relaxed">
                  {article.summary}
                </p>
                <div className="mt-6 pt-4 border-t border-background font-medium text-sm text-primary flex items-center">
                  Read on LinkedIn <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
