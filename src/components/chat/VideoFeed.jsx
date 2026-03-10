import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { VideoOff } from "lucide-react";

export default function VideoFeed({ stream, label, isSelf, isCameraOff, isFullscreen }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  if (isFullscreen) {
    // Remote fullscreen feed
    return (
      <div className="absolute inset-0 bg-black">
        {stream && !isCameraOff ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className={`w-full h-full object-cover ${isSelf ? "scale-x-[-1]" : ""}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-900">
            <div className="text-center">
              <span className="text-8xl block mb-4">🐵</span>
              <span className="text-white/60 font-inter text-lg font-medium">{label}</span>
            </div>
          </div>
        )}
        {/* Label badge */}
        <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md rounded-full px-3 py-1.5">
          <span className="text-xs font-inter font-semibold text-white">{label}</span>
        </div>
      </div>
    );
  }

  // PiP self view — FaceTime style bottom-right corner
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="absolute bottom-28 right-4 z-20 w-32 h-44 sm:w-40 sm:h-56 md:w-44 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}
    >
      {stream && !isCameraOff ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover scale-x-[-1]"
        />
      ) : (
        <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
          <VideoOff className="h-8 w-8 text-white/50" />
        </div>
      )}
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center">
        <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-inter font-semibold rounded-full px-2 py-0.5">{label}</span>
      </div>
    </motion.div>
  );
}