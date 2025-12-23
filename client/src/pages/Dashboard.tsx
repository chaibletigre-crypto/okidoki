import { useWebSocket } from "@/hooks/use-websocket";
import { ClientCard } from "@/components/ClientCard";
import { ConsoleLog } from "@/components/ConsoleLog";
import { GridBackground } from "@/components/GridBackground";
import { Activity, Server, Users, Zap } from "lucide-react";

export default function Dashboard() {
  const { clients, status, logs } = useWebSocket();
  const onlineCount = clients.filter(c => c.status === 'online').length;

  return (
    <div className="min-h-screen text-white p-4 md:p-8 relative">
      <GridBackground />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-primary/20 pb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter">
              LITHIUM <span className="text-primary text-neon">AUTO-FARM</span>
            </h1>
            <p className="text-muted-foreground font-mono mt-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              SYSTEM STATUS: 
              <span className={status === 'connected' ? 'text-primary' : 'text-red-500'}>
                {status.toUpperCase()}
              </span>
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-card/50 backdrop-blur border border-border p-4 rounded-lg min-w-[140px]">
              <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                <Users className="w-3 h-3" /> Total Clients
              </div>
              <div className="text-2xl font-mono font-bold">{clients.length}</div>
            </div>
            <div className="bg-card/50 backdrop-blur border border-border p-4 rounded-lg min-w-[140px]">
              <div className="text-primary/80 text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Online
              </div>
              <div className="text-2xl font-mono font-bold text-primary text-neon">{onlineCount}</div>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <main>
          {clients.length === 0 ? (
            <div 
              className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl bg-black/20"
            >
              <Server className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground font-mono">Waiting for client connections...</p>
              <p className="text-xs text-muted-foreground/50 mt-2">Make sure your script is running and connected.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {clients.map((client, idx) => (
                <ClientCard key={client.userId} client={client} index={idx} />
              ))}
            </div>
          )}
        </main>

        {/* Footer / Console */}
        <footer className="pt-4">
          <ConsoleLog logs={logs} />
          
          <div className="mt-4 text-center text-xs text-muted-foreground font-mono opacity-50">
            LITHIUM v2.0.4 • CONNECTED TO {window.location.host} • SECURE CONNECTION
          </div>
        </footer>
      </div>
    </div>
  );
}
