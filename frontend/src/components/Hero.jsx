import { useEffect } from "react";
import { motion } from "framer-motion";
import clientLogo from "../assets/LOGO.jpeg"; // put your logo in src/assets/

// Hero shows logo -> name -> slogan, then calls onComplete once
export default function Hero({ onComplete }) {
  useEffect(() => {
    // total time until intro finishes (ms). Adjust if you change animation delays/durations
    const total = 3200;
    const t = setTimeout(() => {
      if (onComplete) onComplete();
    }, total);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-black text-center px-6 text-white">
      {/* 1) Rounded logo */}
      <motion.img
        src={clientLogo}
        alt="Client Logo"
        className="w-40 h-40 mb-6 object-cover rounded-full" // rounded-full makes it circular
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* 2) Company Name (appears after logo) */}
      <motion.h1
        className="text-5xl md:text-7xl font-bold text-yellow-400 mb-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        Gloden Stiches
      </motion.h1>

      {/* 3) Slogan (appears after name) */}
      <motion.p
        className="text-lg md:text-2xl text-gray-300 max-w-2xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.9 }}
      >
        “Where tradition meets elegance in every stitch ✨”
      </motion.p>
    </section>
  );
}
