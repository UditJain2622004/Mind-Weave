import { motion } from "framer-motion";

interface VoiceVisualizerProps {
  isListening: boolean;
  isSpeaking: boolean; // AI speaking
}

export function VoiceVisualizer({ isListening, isSpeaking }: VoiceVisualizerProps) {
  return (
    <div className="h-32 flex items-center justify-center gap-1.5">
      {isListening ? (
        // User Listening State - Waveform
        <>
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="w-2 bg-primary/80 rounded-full"
              animate={{
                height: ["20%", "80%", "20%"],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
            />
          ))}
        </>
      ) : isSpeaking ? (
        // AI Speaking State - Gentle Pulse
        <div className="relative flex items-center justify-center">
           <motion.div
            className="absolute w-24 h-24 bg-secondary/50 rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
           <motion.div
            className="absolute w-20 h-20 bg-secondary/60 rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
          />
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center relative z-10">
            <div className="w-12 h-12 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full animate-pulse" />
          </div>
        </div>
      ) : (
        // Idle State
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-muted-foreground/30 rounded-full" />
        </div>
      )}
    </div>
  );
}
