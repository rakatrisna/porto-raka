"use client";

import { motion } from "framer-motion";
import { Layout, Globe, Bug } from "lucide-react";

const services = [
  {
    title: "Enterprise UI Slicing",
    description: "Transforming Figma designs into modular, accessible Next.js frontend architectures optimized for maximum performance.",
    icon: Layout,
    color: "bg-blue-500",
  },
  {
    title: "System Integration",
    description: "Implementing robust API connectivity with complex state management to ensure data integrity and a seamless user experience.",
    icon: Globe,
    color: "bg-purple-500",
  },
  {
    title: "Technical Audit & Polish",
    description: "Modernizing codebase, resolving critical bugs, and optimizing Core Web Vitals to elevate the quality standards and reliability of your digital platform.",
    icon: Bug,
    color: "bg-emerald-500",
  },
];

export const Services = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Strategic Frontend Solutions</h2>
          <p className="mt-4 text-lg text-slate-600">Professional technical services designed to support the growth of your digital business.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
