'use client';

import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/lib/store';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

export type PresenceUser = {
  userId: string;
  name: string;
  cursor: { x: number; y: number } | null;
};

export type CollabCallbacks = {
  onUserJoined?: (data: { userId: string; name: string }) => void;
  onUserLeft?: (data: { userId: string }) => void;
  onPresenceUpdate?: (users: PresenceUser[]) => void;
  onCursorUpdate?: (data: { userId: string; name: string; cursor: { x: number; y: number } }) => void;
  onItemMoved?: (data: { itemId: string; x: number; y: number; rotation?: number; movedBy: string }) => void;
  onItemAdded?: (data: any) => void;
  onItemRemoved?: (data: { itemId: string; removedBy: string }) => void;
  onRoomConfigUpdated?: (data: any) => void;
  onChatMessage?: (data: { message: string; userId: string; name: string; timestamp: string }) => void;
};

export function useCollaboration(roomId: string | null, callbacks: CollabCallbacks = {}) {
  const socketRef = useRef<Socket | null>(null);
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    if (!roomId || !token) return;

    const socket = io(`${WS_URL}/collaboration`, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[WS] Connected to collaboration server');
      socket.emit('room:join', { roomId });
    });

    socket.on('disconnect', () => {
      console.log('[WS] Disconnected');
    });

    socket.on('connect_error', (err) => {
      console.warn('[WS] Connection error:', err.message);
    });

    // Register callbacks
    if (callbacks.onUserJoined) socket.on('user:joined', callbacks.onUserJoined);
    if (callbacks.onUserLeft) socket.on('user:left', callbacks.onUserLeft);
    if (callbacks.onPresenceUpdate) socket.on('presence:update', callbacks.onPresenceUpdate);
    if (callbacks.onCursorUpdate) socket.on('cursor:update', callbacks.onCursorUpdate);
    if (callbacks.onItemMoved) socket.on('item:moved', callbacks.onItemMoved);
    if (callbacks.onItemAdded) socket.on('item:added', callbacks.onItemAdded);
    if (callbacks.onItemRemoved) socket.on('item:removed', callbacks.onItemRemoved);
    if (callbacks.onRoomConfigUpdated) socket.on('room:config:updated', callbacks.onRoomConfigUpdated);
    if (callbacks.onChatMessage) socket.on('chat:message', callbacks.onChatMessage);

    return () => {
      socket.emit('room:leave');
      socket.disconnect();
      socketRef.current = null;
    };
  }, [roomId, token]);

  const emitCursorMove = useCallback((x: number, y: number) => {
    socketRef.current?.emit('cursor:move', { x, y });
  }, []);

  const emitItemMove = useCallback((itemId: string, x: number, y: number, rotation?: number) => {
    socketRef.current?.emit('item:move', { itemId, x, y, rotation });
  }, []);

  const emitItemAdd = useCallback((item: any) => {
    socketRef.current?.emit('item:add', item);
  }, []);

  const emitItemRemove = useCallback((itemId: string) => {
    socketRef.current?.emit('item:remove', { itemId });
  }, []);

  const emitRoomConfig = useCallback((config: any) => {
    socketRef.current?.emit('room:config', config);
  }, []);

  const emitChatMessage = useCallback((message: string) => {
    socketRef.current?.emit('chat:message', { message });
  }, []);

  return {
    isConnected: socketRef.current?.connected ?? false,
    emitCursorMove,
    emitItemMove,
    emitItemAdd,
    emitItemRemove,
    emitRoomConfig,
    emitChatMessage,
  };
}
