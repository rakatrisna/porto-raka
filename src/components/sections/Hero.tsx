"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 mb-6">
              Open for strategic project collaborations
            </span>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl mb-8 max-w-4xl">
              Transforming Design into <span className="text-blue-600">Scalable</span> Digital Solutions
            </h1>
            <p className="text-lg leading-8 text-slate-600 mb-10 max-w-2xl mx-auto">
              Empowering enterprises with performant and reliable web interfaces. Specialized in industry-standard Figma to Next.js conversion, seamless system integration, and enterprise-grade performance optimization.
            </p>
            <div className="flex items-center justify-center gap-x-6">
            <Button size="lg" className="gap-2"
        onClick={() =>
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=rakatrisnapratama@gmail.com",
      "_blank"
    )
  }>
  Start a Project <ArrowRight className="w-5 h-5" />
</Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-16 w-full max-w-5xl rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-2xl"
          >
            <div className="aspect-[16/9] overflow-hidden rounded-lg bg-white shadow-inner flex items-center justify-center text-slate-400 font-mono text-sm">
              {/* Placeholder for a code snippet or hero image */}
              <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 p-8 text-left">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <pre className="text-slate-800">
                  <code>{`const Portfolio = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold">
        Professional Frontend Developer
      </h1>
      <p className="mt-4 text-slate-600">
        Specializing in Figma to Next.js slicing
      </p>
    </div>
  );
};`}</code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
