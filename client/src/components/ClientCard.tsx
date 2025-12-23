import { RobloxClient } from "@shared/schema";
import { User, Clock, Shield } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

interface ClientCardProps {
  client: RobloxClient;
  index: number;
}

export function ClientCard({ client, index }: ClientCardProps) {
  const avatarUrl = `https://www.roblox.com/headshot-thumbnail/image?userId=${client.userId}&width=420&height=420&format=png`;

  return (
    <div
      className="group relative bg-card border border-border rounded-lg overflow-hidden glow-hover"
    >
      {/* Header Background */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-primary/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 relative z-10 flex flex-col items-center">
        {/* Avatar Container with Hexagon Mask simulation or just circular glow */}
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse" />
          <div className="relative w-24 h-24 rounded-full border-2 border-primary/30 p-1 group-hover:border-primary transition-colors bg-background">
            <img 
              src={avatarUrl} 
              alt={client.username}
              className="w-full h-full rounded-full object-cover bg-black/50"
              onError={(e) => {
                // Fallback if image fails
                (e.target as HTMLImageElement).src = 'https://tr.rbxcdn.com/53eb9b17fe1432a809c73a132d78f55e/420/420/Image/Png'; 
              }}
            />
          </div>
          <div className="absolute -bottom-1 right-0">
             <div className={`w-4 h-4 rounded-full border-2 border-background ${client.status === 'online' ? 'bg-primary shadow-[0_0_10px_#00ff96]' : 'bg-gray-500'}`} />
          </div>
        </div>

        <h3 className="text-xl font-display font-bold text-white mb-1 tracking-wide group-hover:text-primary transition-colors">
          {client.username}
        </h3>
        
        <p className="text-xs text-muted-foreground font-mono mb-4 flex items-center gap-1">
          <Shield className="w-3 h-3" />
          ID: {client.userId}
        </p>

        <div className="w-full grid grid-cols-2 gap-2 mt-2">
          <div className="col-span-2 flex justify-center mb-2">
            <StatusBadge status={client.status} />
          </div>
          
          <div className="bg-secondary/50 rounded p-2 flex flex-col items-center border border-white/5">
            <span className="text-[10px] uppercase text-muted-foreground mb-1">Ping</span>
            <span className="text-sm font-mono text-primary">
              {Date.now() - client.lastPing < 60000 ? '<1m' : Math.floor((Date.now() - client.lastPing) / 60000) + 'm'}
            </span>
          </div>
          
          <div className="bg-secondary/50 rounded p-2 flex flex-col items-center border border-white/5">
             <span className="text-[10px] uppercase text-muted-foreground mb-1">Uptime</span>
             <span className="text-sm font-mono text-white">
               <Clock className="w-3 h-3 inline mr-1" />
               --
             </span>
          </div>
        </div>
      </div>

      {/* Futuristic Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-50" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary opacity-50" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-50" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-50" />
    </div>
  );
}
