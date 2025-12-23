import { useEffect, useRef } from "react";
import { Terminal, AlertCircle, CheckCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type LogType = 'info' | 'success' | 'warning' | 'error';

interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: LogType;
}

interface ConsoleLogProps {
  logs: LogEntry[];
}

export function ConsoleLog({ logs }: ConsoleLogProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full bg-black/80 border border-primary/20 rounded-lg overflow-hidden font-mono text-xs backdrop-blur-sm shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-primary/10 border-b border-primary/20">
        <div className="flex items-center gap-2 text-primary">
          <Terminal className="w-4 h-4" />
          <span className="font-bold tracking-widest uppercase">System Logs</span>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500/20" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
          <div className="w-2 h-2 rounded-full bg-green-500/20" />
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="h-48 overflow-y-auto p-4 space-y-1.5 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent"
      >
        {logs.length === 0 ? (
          <div className="text-muted-foreground italic opacity-50">Waiting for system events...</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex items-start gap-3 hover:bg-white/5 p-0.5 rounded px-2 transition-colors">
              <span className="text-muted-foreground shrink-0 select-none">
                {format(log.timestamp, 'HH:mm:ss.SSS')}
              </span>
              <div className="shrink-0 mt-0.5">
                {log.type === 'info' && <Info className="w-3 h-3 text-blue-400" />}
                {log.type === 'success' && <CheckCircle className="w-3 h-3 text-primary" />}
                {log.type === 'warning' && <AlertCircle className="w-3 h-3 text-yellow-400" />}
                {log.type === 'error' && <AlertCircle className="w-3 h-3 text-red-500" />}
              </div>
              <span className={cn(
                "break-all",
                log.type === 'error' ? "text-red-400" :
                log.type === 'success' ? "text-primary" :
                log.type === 'warning' ? "text-yellow-400" :
                "text-gray-300"
              )}>
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
