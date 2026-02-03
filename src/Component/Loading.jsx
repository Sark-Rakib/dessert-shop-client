import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-amber-50 z-50">
      {/* Spinning clay pot animation */}
      <motion.div
        className="w-24 h-24 bg-amber-600 rounded-full flex items-center justify-center shadow-xl"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
      >
        {/* Inner steam bubbles */}
        <motion.div
          className="w-12 h-12 bg-yellow-300 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Optional text */}
      <motion.p
        className="absolute bottom-20 text-amber-700 font-semibold text-lg"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        Harir Shad is Loading...
      </motion.p>
    </div>
  );
};

export default Loading;
