import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function VideoFeed({ stream, label, isSelf, isCameraOff }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative overflow-hidden ${
        isSelf
          ? "absolute bottom-24 right-4 w-36 h-48 md:w-48 md:h-64 z-10 rounded-2xl shadow-2xl border-2 border-card"
          : "w-full h-full"
      }`}
    >
      {isCameraOff || !stream ? (
        <div className="w-full h-full bg-secondary flex items-center justify-center">
          <div className="text-center">
            <span className="text-5xl block mb-3">🐵</span>
            <span className="text-muted-foreground font-inter text-sm font-medium">{label}</span>
          </div>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isSelf}
          className={`w-full h-full object-cover ${isSelf ? "transform scale-x-[-1]" : ""}`}
        />
      )}

      {/* Label */}
      <div className="absolute top-3 left-3 bg-card/70 backdrop-blur-md rounded-full px-3 py-1">
        <span className="text-xs font-inter font-semibold text-foreground">{label}</span>
      </div>
    </motion.div>
  );
}