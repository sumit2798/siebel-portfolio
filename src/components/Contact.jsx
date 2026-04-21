import React from 'react';
import { Mail, Code, Users, Terminal as TerminalIcon } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background border-t border-surfaceHover">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-surface rounded-xl mb-6">
          <TerminalIcon className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to Discuss Architecture?</h2>
        <p className="text-textMuted text-lg max-w-2xl mx-auto mb-10">
          Whether you need to scale an existing CRM deployment, refactor monolithic business services, or are looking for a senior technical lead, I'm open to conversations.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <a href="mailto:sumitpatnaik2798@gmail.com" className="flex items-center space-x-2 px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors w-full sm:w-auto justify-center">
            <Mail className="w-5 h-5" />
            <span>sumitpatnaik2798@gmail.com</span>
          </a>
        </div>

        <div className="flex justify-center space-x-8">
          <a href="http://www.linkedin.com/in/sumit2798" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-primary transition-colors flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a href="https://github.com/sumit2798" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-textMain transition-colors flex items-center space-x-2">
            <Code className="w-5 h-5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a href="/Patnaik_Sumit_Siebel_Developer.pdf" download className="text-textMuted hover:text-accent transition-colors flex items-center space-x-2 border border-surfaceHover px-3 py-1 rounded-md text-sm">
            <span className="font-mono">{">"} view_resume.pdf</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
