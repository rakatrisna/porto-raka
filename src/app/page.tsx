import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyChooseMe } from "@/components/sections/WhyChooseMe";
import { SampleWork } from "@/components/sections/SampleWork";
import { Workflow } from "@/components/sections/Workflow";
import { CTA } from "@/components/sections/CTA";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <WhyChooseMe />
      <SampleWork />
      <Workflow />
      <CTA />
      
      <footer className="py-12 border-t border-slate-100 text-center text-slate-500 text-sm">
        <div className="container mx-auto px-6">
          <p>© {new Date().getFullYear()} Professional Frontend Engineering Services. Elevating digital standards through precision code.</p>
        </div>
      </footer>
    </main>
  );
}
