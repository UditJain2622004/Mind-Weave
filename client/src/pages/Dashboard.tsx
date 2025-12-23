import { MobileLayout } from "@/components/layout/MobileLayout";
import { MOCK_USER, MOCK_MOOD_HISTORY, MOCK_MEMORIES } from "@/lib/mockData";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { Link } from "wouter";
import { ArrowRight, CloudSun, Mic } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const latestMemory = MOCK_MEMORIES[0];

  return (
    <MobileLayout>
      <div className="p-6 space-y-8 pb-24">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm font-medium">Good Morning,</p>
            <h1 className="text-3xl font-serif text-foreground">{MOCK_USER.name}</h1>
          </div>
          <Link href="/profile">
             <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                <img src={MOCK_USER.avatar} alt="Profile" className="w-full h-full object-cover" />
             </div>
          </Link>
        </header>

        {/* Mood Card */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-medium text-lg">Weekly Mood</h2>
            <span className="text-xs text-muted-foreground bg-white px-2 py-1 rounded-full shadow-sm">Average: 8.5</span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-48 w-full bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_MOOD_HISTORY}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  dy={10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </section>

        {/* Quick Action */}
        <section>
          <Link href="/session">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-foreground text-background rounded-3xl p-6 flex items-center justify-between shadow-lg shadow-foreground/5 cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="font-medium text-lg">How are you feeling?</h3>
                <p className="text-sm opacity-80">I'm here to listen.</p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Mic className="text-background" />
              </div>
            </motion.div>
          </Link>
        </section>

        {/* Recent Memory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-medium text-lg">Recent Memory</h2>
            <Link href="/memories">
              <span className="text-xs text-primary font-medium flex items-center gap-1">
                View all <ArrowRight size={12} />
              </span>
            </Link>
          </div>
          
          <div className="bg-white p-5 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.02)] border border-slate-100 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                <CloudSun size={14} className="text-orange-400" />
                {latestMemory.emotion}
              </div>
              <span className="text-xs text-slate-400">Yesterday</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              "{latestMemory.summary}"
            </p>
          </div>
        </section>
      </div>
    </MobileLayout>
  );
}
