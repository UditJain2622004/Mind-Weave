import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { MOCK_MEMORIES } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Search, Filter, MessageCircle, CloudSun, Calendar } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";

export default function Memories() {
  const [filter, setFilter] = useState<"all" | "thought" | "conversation">("all");

  const filteredMemories = MOCK_MEMORIES.filter(
    (m) => filter === "all" || m.type === filter
  );

  return (
    <MobileLayout>
      <div className="p-6 space-y-6 pb-24">
        <header className="space-y-4">
          <h1 className="text-3xl font-serif text-foreground">Memories</h1>
          
          {/* Search Mockup */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              placeholder="Search your thoughts..." 
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl shadow-sm border-none outline-none text-sm placeholder:text-muted-foreground/70"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {["all", "thought", "conversation"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={clsx(
                  "px-4 py-2 rounded-full text-xs font-medium capitalize whitespace-nowrap transition-colors border",
                  filter === f
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-muted-foreground border-slate-200 hover:border-slate-300"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-4">
          {filteredMemories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-5 rounded-2xl shadow-[0_2px_12px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={clsx(
                    "p-1.5 rounded-full",
                    memory.type === "conversation" ? "bg-blue-50 text-blue-500" : "bg-purple-50 text-purple-500"
                  )}>
                    {memory.type === "conversation" ? <MessageCircle size={14} /> : <CloudSun size={14} />}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground capitalize">{memory.emotion}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-300">
                  <Calendar size={12} />
                  {format(new Date(memory.timestamp), "MMM d")}
                </div>
              </div>

              <div className="space-y-1">
                {memory.summary && (
                  <h3 className="font-medium text-slate-800 text-sm">{memory.summary}</h3>
                )}
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                  "{memory.content}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
