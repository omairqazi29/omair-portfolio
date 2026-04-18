'use client';

import { motion } from 'framer-motion';

const DocumentParsingDiagram = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-blue-500/5 rounded-lg overflow-hidden border border-blue-500/10 p-4">
    <div className="flex items-center gap-4 w-full">
      {/* Input Doc */}
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="w-16 h-20 bg-white/10 border border-white/20 rounded-sm p-2 flex flex-col gap-1.5"
      >
        <div className="h-1 w-full bg-white/20" />
        <div className="h-1 w-3/4 bg-white/10" />
        <div className="h-1 w-full bg-white/10" />
        <div className="h-1 w-1/2 bg-white/20" />
      </motion.div>
      
      {/* Processing Arrow */}
      <div className="flex-grow flex flex-col items-center">
        <div className="w-full h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500 to-blue-500/0 relative">
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-8 h-full bg-white shadow-[0_0_10px_#fff]"
          />
        </div>
        <span className="text-[8px] font-mono text-blue-400 mt-2 uppercase tracking-tighter">AI Extraction</span>
      </div>

      {/* Output Data */}
      <div className="grid grid-cols-2 gap-1">
        {[...Array(4)].map((_, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.2, repeat: Infinity, repeatDelay: 2 }}
            className="w-6 h-6 rounded-sm bg-blue-500/20 border border-blue-500/30" 
          />
        ))}
      </div>
    </div>
  </div>
);

const InventoryPredictionDiagram = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-orange-500/5 rounded-lg overflow-hidden border border-orange-500/10 p-4">
    <div className="w-full h-full flex items-end gap-1">
      {[40, 70, 45, 90, 65, 85, 50].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 1, delay: i * 0.1, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
          className="flex-grow bg-gradient-to-t from-orange-500/40 to-orange-400/10 rounded-t-sm"
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-[10px] font-mono text-orange-400 bg-black/40 px-2 py-1 rounded border border-orange-400/20">
          TREND: +12.4%
        </div>
      </div>
    </div>
  </div>
);

const GradientSliderDiagram = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-indigo-500/5 rounded-lg overflow-hidden border border-indigo-500/10 p-6">
    <div className="w-full max-w-[180px] h-3 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full relative">
      <motion.div 
        animate={{ left: ["10%", "90%", "10%"] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-1.5 w-6 h-6 bg-white rounded-full shadow-lg border-4 border-indigo-950 cursor-pointer"
      />
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-mono text-indigo-400 uppercase tracking-widest whitespace-nowrap">
        Linear-Gradient: Native
      </div>
    </div>
  </div>
);

const IntrusionDetectionDiagram = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-emerald-500/5 rounded-lg overflow-hidden border border-emerald-500/10 p-4">
    <div className="relative w-24 h-24">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-2 border-dashed border-emerald-500/20 rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
          <div className="w-6 h-1 bg-emerald-400 rounded-full animate-pulse" />
        </div>
      </div>
      {[0, 120, 240].map((deg, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{ duration: 2, delay: i * 0.6, repeat: Infinity }}
          style={{ transform: `rotate(${deg}deg) translateY(-40px)` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full blur-[2px]"
        />
      ))}
    </div>
  </div>
);

const TechnicalDiagram = ({ type }: { type: string }) => {
  switch (type) {
    case 'vibeops': return <DocumentParsingDiagram />;
    case 'rocket': return <InventoryPredictionDiagram />;
    case 'nativescript': return <GradientSliderDiagram />;
    case 'intrusion': return <IntrusionDetectionDiagram />;
    default: return null;
  }
};

export default TechnicalDiagram;
