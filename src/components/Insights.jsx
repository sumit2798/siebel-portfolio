import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const articles = [
  {
    title: "How Siebel Query Execution Actually Works",
    summary: "A deep dive into the Object Manager, SQL generation, and how specific business component search specifications translate into Oracle execution plans.",
    date: "Mar 12, 2026",
    readTime: "8 min read"
  },
  {
    title: "B+ Tree Indexing Explained in Oracle",
    summary: "Visualizing block reads and understanding why adding an index isn't always the silver bullet for CRM performance degradation.",
    date: "Feb 28, 2026",
    readTime: "12 min read"
  },
  {
    title: "Heap Memory vs Threads in CRM Systems",
    summary: "Analyzing JVM behavior within Java Business Services and how thread pooling prevents application server crashes under heavy load.",
    date: "Jan 15, 2026",
    readTime: "10 min read"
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
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="h-full bg-surface rounded-xl p-6 border border-surfaceHover group-hover:border-primary/50 transition-all flex flex-col">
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
                  Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
