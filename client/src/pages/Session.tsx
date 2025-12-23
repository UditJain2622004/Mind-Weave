import { useState, useEffect, useRef } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { VoiceVisualizer } from "@/components/voice/VoiceVisualizer";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, X, MessageSquare, AudioLines, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { clsx } from "clsx";

type Mode = "free-speak" | "conversation";

export default function Session() {
  const [mode, setMode] = useState<Mode>("conversation");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false); // AI Speaking
  const [transcript, setTranscript] = useState<string[]>([]);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom of transcript
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      // Simulate AI processing and response if in conversation mode
      if (mode === "conversation") {
        setTimeout(() => {
          setIsSpeaking(true);
          setTranscript(prev => [...prev, "I hear that you're feeling overwhelmed. It's completely normal to feel that way given your workload. Have you been able to take any small breaks?"]);
          
          setTimeout(() => {
            setIsSpeaking(false);
          }, 4000);
        }, 1000);
      }
    } else {
      setIsListening(true);
      // Simulate live transcription
      setTimeout(() => {
        if (isListening) return; // check if still listening
        setTranscript(prev => [...prev, "I've been working really hard but I feel like I'm not making progress..."]);
      }, 2000);
    }
  };

  return (
    <MobileLayout showNav={false}>
      <div className="h-full flex flex-col relative bg-background">
        {/* Header Controls */}
        <div className="px-6 py-6 flex items-center justify-between z-10">
          <Link href="/dashboard">
            <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
              <X size={20} />
            </button>
          </Link>
          
          {/* Mode Toggle */}
          <div className="bg-slate-100 p-1 rounded-full flex gap-1">
            <button 
              onClick={() => setMode("free-speak")}
              className={clsx(
                "px-4 py-2 rounded-full text-xs font-medium transition-all",
                mode === "free-speak" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Free Speak
            </button>
            <button 
              onClick={() => setMode("conversation")}
              className={clsx(
                "px-4 py-2 rounded-full text-xs font-medium transition-all",
                mode === "conversation" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Conversation
            </button>
          </div>

          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative">
          
          {/* Transcript Area - Fades out at top */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 mask-image-gradient">
            <AnimatePresence initial={false}>
              {transcript.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center text-muted-foreground/60 space-y-4 pb-20"
                >
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                    {mode === "conversation" ? <Sparkles size={24} className="text-primary/40" /> : <AudioLines size={24} className="text-primary/40" />}
                  </div>
                  <p className="max-w-[200px]">
                    {mode === "conversation" 
                      ? "I'm listening. Tell me what's on your mind, and we can talk through it." 
                      : "Speak freely. I'll listen without interrupting and remember everything for you."}
                  </p>
                </motion.div>
              )}
              
              {transcript.map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx(
                    "p-4 rounded-2xl text-sm leading-relaxed max-w-[85%]",
                    i % 2 === 0 // Assuming simple alternation for mockup: User (even) / AI (odd) logic usually reversed but fine for mockup
                      ? "bg-slate-100 text-slate-700 ml-auto rounded-tr-sm" // User
                      : "bg-primary/10 text-foreground mr-auto rounded-tl-sm" // AI
                  )}
                >
                  {text}
                </motion.div>
              ))}
              <div ref={transcriptEndRef} />
            </AnimatePresence>
          </div>

          {/* Active Voice Visualization */}
          <div className="h-48 flex flex-col items-center justify-center relative bg-gradient-to-t from-background via-background to-transparent">
             <VoiceVisualizer isListening={isListening} isSpeaking={isSpeaking} />
             
             <p className="text-xs text-muted-foreground font-medium mt-4 h-4">
                {isListening ? "Listening..." : isSpeaking ? "Speaking..." : "Tap to speak"}
             </p>

             {/* Main Action Button */}
             <motion.button
              onClick={toggleListening}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                scale: isListening ? 1.1 : 1,
                boxShadow: isListening ? "0 0 0 8px rgba(var(--primary), 0.2)" : "0 0 0 0px rgba(0,0,0,0)"
              }}
              className={clsx(
                "mt-6 mb-8 w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-colors duration-300",
                isListening 
                  ? "bg-red-400 text-white shadow-red-200" 
                  : "bg-foreground text-background shadow-slate-200"
              )}
             >
                {isListening ? <MicOff size={28} /> : <Mic size={28} />}
             </motion.button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
