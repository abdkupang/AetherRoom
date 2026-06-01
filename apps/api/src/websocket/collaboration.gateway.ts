import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';

interface ConnectedUser {
  userId: string;
  name: string;
  socketId: string;
  roomId: string | null;
  cursor: { x: number; y: number } | null;
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
  namespace: '/collaboration',
})
export class CollaborationGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private connectedUsers = new Map<string, ConnectedUser>();

  constructor(private jwt: JwtService) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.split(' ')[1];
      if (!token) {
        client.disconnect();
        return;
      }
      const payload = this.jwt.verify(token);
      this.connectedUsers.set(client.id, {
        userId: payload.sub,
        name: payload.name || 'Anonymous',
        socketId: client.id,
        roomId: null,
        cursor: null,
      });
      console.log(`[WS] Client connected: ${client.id} (user: ${payload.sub})`);
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const user = this.connectedUsers.get(client.id);
    if (user?.roomId) {
      client.to(user.roomId).emit('user:left', { userId: user.userId, socketId: client.id });
      this.broadcastPresence(user.roomId);
    }
    this.connectedUsers.delete(client.id);
    console.log(`[WS] Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('room:join')
  handleJoinRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { roomId: string }) {
    const user = this.connectedUsers.get(client.id);
    if (!user) return;

    // Leave previous room
    if (user.roomId) {
      client.leave(user.roomId);
      client.to(user.roomId).emit('user:left', { userId: user.userId });
    }

    // Join new room
    user.roomId = data.roomId;
    client.join(data.roomId);

    // Notify others
    client.to(data.roomId).emit('user:joined', { userId: user.userId, name: user.name });

    // Send current presence list
    const presence = this.getRoomPresence(data.roomId);
    this.server.to(data.roomId).emit('presence:update', presence);

    return { event: 'room:joined', data: { roomId: data.roomId, presence } };
  }

  @SubscribeMessage('room:leave')
  handleLeaveRoom(@ConnectedSocket() client: Socket) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    client.leave(user.roomId);
    client.to(user.roomId).emit('user:left', { userId: user.userId });
    user.roomId = null;
    user.cursor = null;
  }

  @SubscribeMessage('cursor:move')
  handleCursorMove(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { x: number; y: number },
  ) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    user.cursor = { x: data.x, y: data.y };
    client.to(user.roomId).emit('cursor:update', {
      userId: user.userId,
      name: user.name,
      cursor: user.cursor,
    });
  }

  @SubscribeMessage('item:move')
  handleItemMove(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { itemId: string; x: number; y: number; rotation?: number },
  ) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    // Broadcast to all others in room
    client.to(user.roomId).emit('item:moved', {
      ...data,
      movedBy: user.userId,
    });
  }

  @SubscribeMessage('item:add')
  handleItemAdd(@ConnectedSocket() client: Socket, @MessageBody() data: any) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    client.to(user.roomId).emit('item:added', { ...data, addedBy: user.userId });
  }

  @SubscribeMessage('item:remove')
  handleItemRemove(@ConnectedSocket() client: Socket, @MessageBody() data: { itemId: string }) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    client.to(user.roomId).emit('item:removed', { ...data, removedBy: user.userId });
  }

  @SubscribeMessage('room:config')
  handleRoomConfig(@ConnectedSocket() client: Socket, @MessageBody() data: any) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    client.to(user.roomId).emit('room:config:updated', { ...data, updatedBy: user.userId });
  }

  @SubscribeMessage('chat:message')
  handleChatMessage(@ConnectedSocket() client: Socket, @MessageBody() data: { message: string }) {
    const user = this.connectedUsers.get(client.id);
    if (!user?.roomId) return;

    this.server.to(user.roomId).emit('chat:message', {
      message: data.message,
      userId: user.userId,
      name: user.name,
      timestamp: new Date().toISOString(),
    });
  }

  private getRoomPresence(roomId: string) {
    const users: any[] = [];
    this.connectedUsers.forEach((user) => {
      if (user.roomId === roomId) {
        users.push({ userId: user.userId, name: user.name, cursor: user.cursor });
      }
    });
    return users;
  }

  private broadcastPresence(roomId: string) {
    const presence = this.getRoomPresence(roomId);
    this.server.to(roomId).emit('presence:update', presence);
  }
}
