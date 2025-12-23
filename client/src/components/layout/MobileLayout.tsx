import React from "react";
import { Link, useLocation } from "wouter";
import { Home, Mic, BookHeart, User as UserIcon } from "lucide-react";
import { clsx } from "clsx";

interface MobileLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export function MobileLayout({ children, showNav = true }: MobileLayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-0 md:p-8">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md h-[100dvh] md:h-[850px] bg-background md:rounded-[2.5rem] md:shadow-2xl md:border-[8px] md:border-slate-900 overflow-hidden relative flex flex-col">
        {/* Dynamic Island / Notch Placeholder for Desktop Look */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-2xl z-50"></div>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
          {children}
        </main>

        {/* Bottom Navigation */}
        {showNav && (
          <nav className="h-20 bg-white/80 backdrop-blur-lg border-t border-border/40 flex items-center justify-around px-6 pb-2 z-40">
            <NavLink to="/dashboard" active={location === "/dashboard"} icon={Home} label="Home" />
            <div className="-mt-8">
              <Link href="/session">
                <button className="h-16 w-16 bg-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center text-primary-foreground transition-transform active:scale-95 hover:scale-105">
                  <Mic size={28} />
                </button>
              </Link>
            </div>
            <NavLink to="/memories" active={location === "/memories"} icon={BookHeart} label="Memories" />
          </nav>
        )}
      </div>
    </div>
  );
}

function NavLink({ to, active, icon: Icon, label }: { to: string, active: boolean, icon: any, label: string }) {
  return (
    <Link href={to}>
      <div className={clsx(
        "flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer p-2",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )}>
        <Icon size={24} strokeWidth={active ? 2.5 : 2} />
        <span className="text-[10px] font-medium">{label}</span>
      </div>
    </Link>
  );
}
