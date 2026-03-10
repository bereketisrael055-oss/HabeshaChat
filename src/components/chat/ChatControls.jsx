import React from "react";
import { Button } from "@/components/ui/button";
import { SkipForward, Mic, MicOff, VideoIcon, VideoOff, Flag, PhoneOff } from "lucide-react";
import { motion } from "framer-motion";

export default function ChatControls({
  isMuted,
  isCameraOff,
  onToggleMute,
  onToggleCamera,
  onNext,
  onReport,
  onEnd,
  t
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-0 left-0 right-0 z-30 p-6"
    >
      <div className="max-w-lg mx-auto bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center justify-center gap-3">
          {/* Next */}
          <Button
            onClick={onNext}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-14 px-6 font-inter font-semibold gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transition-all duration-200"
          >
            <SkipForward className="h-5 w-5" />
            {t.next}
          </Button>

          {/* Mute */}
          <Button
            onClick={onToggleMute}
            variant={isMuted ? "destructive" : "secondary"}
            className="rounded-full h-14 w-14 hover:scale-105 transition-all duration-200"
            size="icon"
          >
            {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>

          {/* Camera */}
          <Button
            onClick={onToggleCamera}
            variant={isCameraOff ? "destructive" : "secondary"}
            className="rounded-full h-14 w-14 hover:scale-105 transition-all duration-200"
            size="icon"
          >
            {isCameraOff ? <VideoOff className="h-5 w-5" /> : <VideoIcon className="h-5 w-5" />}
          </Button>

          {/* Report */}
          <Button
            onClick={onReport}
            variant="ghost"
            className="rounded-full h-14 w-14 hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
            size="icon"
          >
            <Flag className="h-5 w-5" />
          </Button>

          {/* End */}
          <Button
            onClick={onEnd}
            variant="destructive"
            className="rounded-full h-14 w-14 hover:scale-105 transition-all duration-200"
            size="icon"
          >
            <PhoneOff className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}