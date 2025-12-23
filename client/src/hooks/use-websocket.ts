import { useState, useEffect, useRef } from 'react';
import type { RobloxClient } from '@shared/schema';

type LogType = 'info' | 'success' | 'warning' | 'error';

interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: LogType;
}

export function useWebSocket() {
  const [clients, setClients] = useState<RobloxClient[]>([]);
  const [status, setStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  const addLog = (message: string, type: LogType = 'info') => {
    setLogs(prev => [
      { id: Math.random().toString(36).substr(2, 9), timestamp: new Date(), message, type },
      ...prev.slice(0, 99) // Keep last 100 logs
    ]);
  };

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;

    function connect() {
      if (wsRef.current?.readyState === WebSocket.OPEN) return;
      
      setStatus('connecting');
      addLog('Initiating WebSocket connection...', 'info');
      
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus('connected');
        addLog('Connected to Lithium Network', 'success');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'clients_update') {
            setClients(data.payload);
            // Don't log every update to avoid spam, or log only changes if sophisticated
          } else {
            addLog(`Received event: ${data.type}`, 'info');
          }
        } catch (err) {
          console.error('Failed to parse WS message', err);
        }
      };

      ws.onclose = () => {
        setStatus('disconnected');
        addLog('Connection lost. Reconnecting in 3s...', 'error');
        wsRef.current = null;
        setTimeout(connect, 3000);
      };

      ws.onerror = () => {
        setStatus('disconnected');
        addLog('WebSocket error occurred', 'error');
      };
    }

    connect();

    return () => {
      wsRef.current?.close();
    };
  }, []);

  return { clients, status, logs };
}
