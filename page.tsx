import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats"; // Added
import WhoIAm from "@/components/sections/WhoIAm";
import WhatIBring from "@/components/sections/WhatIBring";
import Experience from "@/components/sections/Experience";
import GlobalReach from "@/components/sections/GlobalReach";
import Footer from "@/components/sections/Footer";
import SideNav from "@/components/sections/SideNav"; 
import WhatsAppButton from "@/components/sections/WhatsAppButton"; 

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#09090B] block overflow-x-hidden text-white relative">
      <SideNav />
      <WhatsAppButton />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-28 py-16">
        <Hero />
        {/* <Stats /> */} {/* Added beneath Hero */}
        <WhoIAm />
        <WhatIBring />
        <Experience />
        <GlobalReach />
        <Footer />
      </div>
    </main>
  );
}