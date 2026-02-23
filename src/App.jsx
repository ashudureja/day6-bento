import React from 'react';
import { motion } from 'framer-motion';

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1 transition-transform group-hover:translate-x-1">
    <path d="M3.33337 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 3.33334L12.6667 8.00001L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const springConfig = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 1
};

const VisualPaymentForm = () => (
  <div className="w-full h-full bg-whiteflex items-center justify-center p-6 overflow-hidden">
    <motion.div 
      initial={{translateY:200,scale:"60%"}} 
      animate={{translateY:0,scale:"100%"}} 
      transition={{...springConfig, delay: 0.25}} 
      className="w-full max-w-65 bg-white rounded-xl shadow-small p-4 transform translate-y-2"
    >
      <div className="mb-4">
        <div className="h-2 w-16 bg-gray-800 rounded mb-4"></div>
        <div className="flex gap-4 text-[10px] text-gray-500 mb-2">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Card</span>
            <span className="flex items-center gap-1 opacity-50"><div className="w-2 h-2 rounded-full border border-gray-300"></div> Bank</span>
            <span className="flex items-center gap-1 opacity-50"><div className="w-2 h-2 rounded-full border border-gray-300"></div> Transfer</span>
        </div>
      </div>
      <div className="space-y-3">
        <div>
            <div className="h-1.5 w-12 bg-gray-200 rounded mb-1"></div>
            <div className="h-8 w-full border border-gray-200 rounded-md bg-white"></div>
        </div>
        <div className="flex gap-3">
            <div className="flex-1">
                <div className="h-1.5 w-16 bg-gray-200 rounded mb-1"></div>
                <div className="h-8 w-full border border-gray-200 rounded-md bg-white"></div>
            </div>
            <div className="w-12">
                <div className="h-1.5 w-6 bg-gray-200 rounded mb-1"></div>
                <div className="h-8 w-full border border-gray-200 rounded-md bg-white"></div>
            </div>
        </div>
      </div>
    </motion.div>
  </div>
);

const VisualPhoneMockup = () => (
  <div className="w-full h-full bg-gray-50 flex items-end justify-center overflow-hidden pt-8 relative">
    <motion.div 
      initial={{translateX:-400}} 
      animate={{translateX:0}} 
      transition={{...springConfig, delay: 0.25}} 
      className="w-[220px] bg-white border-[6px] border-gray-900 rounded-t-[2.5rem] shadow-xl relative z-10 overflow-hidden h-[240px]"
    >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-xl z-20"></div>
        <div className="pt-8 px-4">
            <div className="flex justify-between items-center mb-6">
                <div className="w-8 h-2 bg-gray-200 rounded"></div>
                <div className="flex gap-1">
                    <div className="w-3 h-2 bg-gray-200 rounded-sm"></div>
                    <div className="w-3 h-2 bg-gray-200 rounded-sm"></div>
                </div>
            </div>
            <div className="text-xs text-gray-400 mb-1">Cash Balance</div>
            <div className="text-2xl font-bold text-gray-900 mb-6">$187,00</div>
            <div className="flex gap-2">
                <div className="flex-1 h-8 bg-gray-100 rounded-lg"></div>
                <div className="flex-1 h-8 bg-gray-100 rounded-lg"></div>
            </div>
        </div>
    </motion.div>

    <motion.div 
      initial={{translateY:40,scale:"160%"}} 
      animate={{translateY:0,scale:"100%"}} 
      transition={{...springConfig, delay: 0.25}} 
      className="absolute top-[37%] right-[8%] w-[190px] h-[100px] bg-gray-900 rounded-xl shadow-depth z-30 p-4 flex flex-col justify-between transform"
    >
        <div className="flex gap-[-4px]">
            <div className="w-6 h-6 rounded-full bg-[#EB001B] opacity-90"></div>
            <div className="w-6 h-6 rounded-full bg-[#F79E1B] -ml-2 opacity-90"></div>
        </div>
        <div className="flex justify-between items-end">
             <div className="flex gap-1">
                <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
             </div>
             <div className="text-white text-xs font-mono">7135</div>
        </div>
    </motion.div>
  </div>
);

const VisualQRCode = () => (
  <div className="w-full h-full bg-gray-50 flex items-center justify-center p-6">
    <div className="relative">
        <motion.div 
          initial={{translateY:40,scale:"40%"}} 
          animate={{translateY:0,scale:"100%"}} 
          transition={{...springConfig, delay: 0.25}} 
          className="p-3 rounded-xl shadow-small border border-gray-100"
        >
            <div className="w-32 h-32 grid grid-cols-6 grid-rows-6 gap-0.5">
                 <div className="col-span-2 row-span-2 border-[3px] border-black rounded-sm relative flex items-center justify-center"><div className="w-2 h-2 bg-black"></div></div>
                 <div className="bg-black col-start-3 row-start-1"></div>
                 <div className="bg-black col-start-4 row-start-2"></div>
                 <div className="col-span-2 row-span-2 col-start-5 border-[3px] border-black rounded-sm relative flex items-center justify-center"><div className="w-2 h-2 bg-black"></div></div>
                 
                 <div className="bg-black col-start-1 row-start-3"></div>
                 <div className="bg-black col-start-2 row-start-4"></div>
                 <div className="bg-black col-start-3 row-start-3"></div>
                 <div className="bg-black col-start-4 row-start-4"></div>
                 <div className="bg-black col-start-5 row-start-3"></div>
                 <div className="bg-black col-start-6 row-start-4"></div>

                 <div className="col-span-2 row-span-2 row-start-5 border-[3px] border-black rounded-sm relative flex items-center justify-center"><div className="w-2 h-2 bg-black"></div></div>
                 <div className="bg-black col-start-3 row-start-5"></div>
                 <div className="bg-black col-start-4 row-start-6"></div>
                 <div className="bg-black col-start-5 row-start-5"></div>
                 <div className="bg-black col-start-6 row-start-6"></div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-red-600 rounded flex items-center justify-center shadow-lg border-2 border-white">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
        </motion.div>

        <motion.div 
          initial={{translateX:-40,scale:"200%"}} 
          animate={{translateX:0,scale:"100%"}} 
          transition={{...springConfig, delay: 0.25}} 
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-depth border border-gray-100 flex items-center gap-2 whitespace-nowrap"
        >
            <CheckIcon />
            <span className="text-sm font-semibold text-gray-900">Pay by Link</span>
        </motion.div>
    </div>
  </div>
);

const FeatureCard = ({ 
    visual, 
    title, 
    description, 
    ctaText,
    index 
}) => {
  return (
    <motion.div 
      initial={{
        y: 400,
        rotate: index === 0 ? -24 : index === 1 ? 0 : 24,
        scale: 0.9,
        opacity: 0
      }}
      animate={{
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1
      }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 18,
        mass: 1.2,
        
      }}
      className="group bg-white rounded-2xl shadow-border overflow-hidden flex flex-col"
    >
      <div className="h-64 w-full shadow-border">
        {visual}
      </div>
      
      <div className="p-8 flex flex-col grow">
        <motion.h3 initial={{opacity:0,filter:"blur(50px)"}} 
          animate={{opacity:1,filter:"blur(0px)"}} 
          transition={{...springConfig, delay: 0.2}}  className="text-[22px] text-black text-shadow-sm font-[heading] mb-2">{title}</motion.h3>
        <motion.p  initial={{opacity:0,filter:"blur(50px)"}} 
          animate={{opacity:1,filter:"blur(0px)"}} 
          transition={{...springConfig, delay: 0.25}} className="text-gray-500 leading-tight  font-light mb-6 grow">{description}</motion.p>
        
        <motion.a initial={{opacity:0,filter:"blur(50px)"}} 
          animate={{opacity:1,filter:"blur(0px)"}} 
          transition={{...springConfig, delay: 0.3}} href="#" className="inline-flex font-[heading] items-center text-red-600 font-medium hover:text-red-700 transition-colors">
          {ctaText}
          <ArrowRightIcon />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default function SwapaySection() {
  return (
    <section className="w-full min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
            <div className="max-w-2xl">
                <motion.h2   className="text-4xl font-[heading] font-light sm:text-5xl tracking-tight text-gray-900 leading-[1.1]">
                    One platform to get paid <br />and grow your 
                    <span className="text-red-600 ml-2 font-[signature]">business</span>
                </motion.h2>
            </div>
            
            <div className="max-w-md">
                <motion.p  className="text-gray-500 text-lg leading-relaxed font-light">
                    Boost revenue, cut costs, and manage payments effortlessly with Swapay. Accept online and in-person payments, streamline payouts, and keep your finances in sync — all from one powerful platform.
                </motion.p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
                visual={<VisualPaymentForm />}
                title="Accept Online Payments"
                description="Grow sales with effortless checkout experiences"
                ctaText="Explore online payments"
                index={0}
            />

            <FeatureCard 
                visual={<VisualPhoneMockup />}
                title="In-Person Payments"
                description="Turn any device into a terminal in minutes"
                ctaText="Explore in-person solutions"
                index={1}
            />

            <FeatureCard 
                visual={<VisualQRCode />}
                title="Get Paid Faster"
                description="Share secure links and receive payments instantly"
                ctaText="Discover payment links"
                index={2}
            />
        </div>
      </div>
    </section>
  );
}