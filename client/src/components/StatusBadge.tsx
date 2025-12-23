import { cn } from "@/lib/utils";
import { Wifi, WifiOff } from "lucide-react";

interface StatusBadgeProps {
  status: 'online' | 'offline';
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isOnline = status === 'online';
  
  return (
    <div className={cn(
      "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-sm",
      isOnline 
        ? "bg-primary/10 border-primary/30 text-primary shadow-[0_0_10px_rgba(0,255,150,0.2)]" 
        : "bg-muted/50 border-white/10 text-muted-foreground",
      className
    )}>
      {isOnline ? (
        <Wifi className="w-3 h-3 animate-pulse" />
      ) : (
        <WifiOff className="w-3 h-3" />
      )}
      <span>{status}</span>
    </div>
  );
}
