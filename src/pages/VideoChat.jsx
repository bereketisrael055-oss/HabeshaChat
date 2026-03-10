import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import translations from "../components/chat/translations";
import VideoFeed from "../components/chat/VideoFeed";
import ChatControls from "../components/chat/ChatControls";
import MatchmakingOverlay from "../components/chat/MatchmakingOverlay";
import PermissionModal from "../components/chat/PermissionModal";
import { toast } from "sonner";

export default function VideoChat() {
  const [lang] = useState(() => localStorage.getItem("habesha-lang") || "en");
  const t = translations[lang];
  const navigate = useNavigate();

  const [matchStatus, setMatchStatus] = useState("permission"); // permission, searching, connecting, connected, disconnected
  const [localStream, setLocalStream] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const pollIntervalRef = useRef(null);
  const queueRecordRef = useRef(null);

  // Request camera/mic permissions
  const requestPermissions = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: true
    });
    setLocalStream(stream);
    setMatchStatus("searching");
    startMatchmaking();
  }, []);

  // Matchmaking logic using entity polling
  const startMatchmaking = useCallback(async () => {
    // Clean up any old records from this user
    const user = await base44.auth.me();
    const existingRecords = await base44.entities.MatchQueue.filter({ user_email: user.email });
    for (const record of existingRecords) {
      await base44.entities.MatchQueue.delete(record.id);
    }

    // Create a new queue entry
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const record = await base44.entities.MatchQueue.create({
      user_email: user.email,
      status: "waiting",
      session_id: sessionId
    });
    queueRecordRef.current = record;

    // Poll for matches
    pollIntervalRef.current = setInterval(async () => {
      // Look for other waiting users
      const waitingUsers = await base44.entities.MatchQueue.filter({ status: "waiting" });
      const otherWaiting = waitingUsers.filter(u => u.user_email !== user.email);

      if (otherWaiting.length > 0) {
        const matchPartner = otherWaiting[0];
        
        // Update both records to matched
        await base44.entities.MatchQueue.update(queueRecordRef.current.id, {
          status: "matched",
          matched_with: matchPartner.user_email
        });
        await base44.entities.MatchQueue.update(matchPartner.id, {
          status: "matched",
          matched_with: user.email
        });

        setMatchStatus("connecting");
        setTimeout(() => {
          setMatchedUser(matchPartner);
          setMatchStatus("connected");
        }, 1500);

        clearInterval(pollIntervalRef.current);
      }

      // Also check if someone matched with us
      const freshRecord = await base44.entities.MatchQueue.filter({ 
        user_email: user.email, 
        status: "matched" 
      });
      if (freshRecord.length > 0 && freshRecord[0].matched_with) {
        setMatchStatus("connecting");
        setTimeout(() => {
          setMatchedUser(freshRecord[0]);
          setMatchStatus("connected");
        }, 1500);
        clearInterval(pollIntervalRef.current);
      }
    }, 2000);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
      // Clean up queue record
      if (queueRecordRef.current) {
        base44.entities.MatchQueue.update(queueRecordRef.current.id, { status: "disconnected" }).catch(() => {});
      }
    };
  }, [localStream]);

  const handleToggleMute = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const handleToggleCamera = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = isCameraOff;
      });
    }
    setIsCameraOff(!isCameraOff);
  };

  const handleNext = () => {
    setMatchedUser(null);
    setMatchStatus("searching");
    startMatchmaking();
  };

  const handleReport = () => {
    toast.success(lang === "am" ? "ሪፖርት ተልኳል" : "Report submitted. Thank you.");
    handleNext();
  };

  const handleEnd = () => {
    if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }
    if (queueRecordRef.current) {
      base44.entities.MatchQueue.update(queueRecordRef.current.id, { status: "disconnected" }).catch(() => {});
    }
    navigate(createPageUrl("Home"));
  };

  if (matchStatus === "permission") {
    return <PermissionModal t={t} onGrant={requestPermissions} />;
  }

  const isConnected = matchStatus === "connected";

  return (
    <div className="fixed inset-0 bg-black flex flex-col">
      <div className="relative flex-1">
        {isConnected ? (
          <>
            {/* Remote video fullscreen when connected */}
            <VideoFeed
              stream={null}
              label={matchedUser?.user_email?.split("@")[0] || t.stranger}
              isSelf={false}
              isFullscreen={true}
              isCameraOff={false}
            />
            {/* Local video PiP in bottom-right corner (FaceTime style) */}
            <VideoFeed
              stream={localStream}
              label={t.you}
              isSelf={true}
              isFullscreen={false}
              isCameraOff={isCameraOff}
            />
          </>
        ) : (
          <>
            {/* Local video fullscreen while searching */}
            <VideoFeed
              stream={localStream}
              label={t.you}
              isSelf={false}
              isFullscreen={true}
              isCameraOff={isCameraOff}
            />
            {/* Matchmaking overlay on top */}
            <MatchmakingOverlay status={matchStatus} t={t} />
          </>
        )}

        {/* Controls always visible */}
        <ChatControls
          isMuted={isMuted}
          isCameraOff={isCameraOff}
          onToggleMute={handleToggleMute}
          onToggleCamera={handleToggleCamera}
          onNext={handleNext}
          onReport={handleReport}
          onEnd={handleEnd}
          t={t}
        />
      </div>
    </div>
  );
}