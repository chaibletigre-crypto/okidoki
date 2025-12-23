import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { type RobloxClient, type WsMessage, type IdentifyPayload } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Initialize WebSocket Server
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  // In-memory state for connected Roblox clients
  const clients = new Map<WebSocket, RobloxClient>();

  // Broadcast function
  const broadcastClients = () => {
    const clientList = Array.from(clients.values());
    const message = JSON.stringify({
      type: 'clients_update',
      payload: clientList
    });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  };

  wss.on('connection', (ws) => {
    console.log('New WebSocket connection');

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString()) as WsMessage;

        if (message.type === 'identify') {
          const payload = message.payload as IdentifyPayload;
          const clientData: RobloxClient = {
            username: payload.username,
            userId: payload.userId,
            status: 'online',
            lastPing: Date.now()
          };
          
          clients.set(ws, clientData);
          console.log(`Client identified: ${payload.username}`);
          
          // Log to DB (fire and forget)
          storage.logSessionStart({ 
            username: payload.username, 
            userId: payload.userId 
          }).catch(console.error);

          broadcastClients();
        }
        
        if (message.type === 'ping') {
          const client = clients.get(ws);
          if (client) {
            client.lastPing = Date.now();
            client.status = 'online';
            broadcastClients(); // Optional: don't broadcast every ping if too frequent
          }
        }

      } catch (e) {
        console.error('Error parsing WS message:', e);
      }
    });

    ws.on('close', () => {
      const client = clients.get(ws);
      if (client) {
        console.log(`Client disconnected: ${client.username}`);
        clients.delete(ws);
        broadcastClients();
      }
    });
  });

  // REST Route for simple health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', clients: clients.size });
  });

  return httpServer;
}
