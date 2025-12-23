import { useState } from "react";
import { useLocation } from "wouter";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      setLocation("/dashboard");
    }, 1500);
  };

  return (
    <MobileLayout showNav={false}>
      <div className="h-full flex flex-col justify-between p-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-primary"
          >
            <Sparkles size={40} />
          </motion.div>
          
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-serif font-medium text-foreground">Serene</h1>
            <p className="text-muted-foreground">Your personal space to be heard.</p>
          </div>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full space-y-4 mb-8"
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-6 py-4 rounded-2xl bg-white border-none shadow-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                value="alex@example.com"
                readOnly
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-6 py-4 rounded-2xl bg-white border-none shadow-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                value="password"
                readOnly
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-foreground text-background font-medium shadow-lg shadow-foreground/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
          
          <p className="text-center text-xs text-muted-foreground/60">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </motion.div>
      </div>
    </MobileLayout>
  );
}
