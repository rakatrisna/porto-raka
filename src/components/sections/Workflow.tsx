"use client";

import { motion } from "framer-motion";
import { GitBranch, MessageSquare, ClipboardList, Rocket, CheckCircle2, Users } from "lucide-react";

const steps = [
  {
    title: "Task Management",
    description: "Collaboration through Jira or Trello for backlog management, sprint planning, and real-time task progress tracking.",
    icon: ClipboardList,
    tags: ["Jira", "Trello", "Linear"]
  },
  {
    title: "Git Workflow",
    description: "Implementation of clean branching standards (GitFlow/Feature Branching) to ensure feature isolation and codebase security.",
    icon: GitBranch,
    tags: ["GitHub", "GitLab", "Bitbucket"]
  },
  {
    title: "Pull Request & Review",
    description: "Comprehensive code review process via Pull Requests to maintain standards of quality, performance, and security before merging.",
    icon: Users,
    tags: ["Code Review", "Quality Control"]
  },
  {
    title: "CI/CD Deployment",
    description: "Automation of testing and deployment (Vercel/Netlify) to ensure every update is delivered stably to staging or production environments.",
    icon: Rocket,
    tags: ["Vercel", "CI/CD", "Automated Testing"]
  },
];

export const Workflow = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Team Collaboration Methodology</h2>
          <p className="mt-4 text-lg text-slate-600">Seamless integration with your engineering team's workflow using industry standards.</p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm border border-slate-100 group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors">
                  <step.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">{step.description}</p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
