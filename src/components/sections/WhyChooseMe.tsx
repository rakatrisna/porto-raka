"use client";

import { motion } from "framer-motion";
import { Zap, Code2, ShieldCheck } from "lucide-react";

const reasons = [
  {
    title: "Operational Efficiency",
    description: "Structured development methodologies ensure timely project delivery with consistent quality standards.",
    icon: Zap,
  },
  {
    title: "Maintainable Architecture",
    description: "Modular and well-documented code writing minimizes technical debt for future scalability.",
    icon: Code2,
  },
  {
    title: "Reliability & Compatibility",
    description: "Guaranteed stable performance and visual consistency across platforms through comprehensive testing.",
    icon: ShieldCheck,
  },
];

export const WhyChooseMe = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
              Why Partner with Me?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              I integrate technical expertise with a deep understanding of business goals to deliver results that make a real impact.
            </p>
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <reason.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{reason.title}</h3>
                    <p className="text-slate-600">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-square bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center p-12">
            <div className="text-white">
  <h3 className="text-2xl font-semibold mb-6">
    Work Approach
  </h3>

  <div className="space-y-4 text-sm leading-relaxed">
    <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
      <div className="font-semibold mb-1">Code Quality First</div>
      <p className="opacity-80">
        Writing clean, modular, and maintainable code for long-term needs.
      </p>
    </div>

    <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
      <div className="font-semibold mb-1">Fast & Reliable Delivery</div>
      <p className="opacity-80">
        Focusing on completing tasks quickly without compromising UI quality and consistency.
      </p>
    </div>

    <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
      <div className="font-semibold mb-1">Team Collaboration Ready</div>
      <p className="opacity-80">
        Experienced in working with Git, pull requests, and task systems like Jira or Trello.
      </p>
    </div>
  </div>
</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
