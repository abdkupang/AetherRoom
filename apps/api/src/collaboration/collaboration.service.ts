import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CollaborationService {
  constructor(private prisma: PrismaService) {}

  async invite(roomId: string, ownerId: string, email: string, role: 'EDITOR' | 'VIEWER') {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.ownerId !== ownerId) throw new ForbiddenException('Only owner can invite');

    const invitedUser = await this.prisma.user.findUnique({ where: { email } });
    if (!invitedUser) throw new NotFoundException('User not found');

    const existing = await this.prisma.collaboration.findUnique({
      where: { roomId_userId: { roomId, userId: invitedUser.id } },
    });
    if (existing) throw new ConflictException('User already has access');

    const inviteToken = uuidv4();
    const collab = await this.prisma.collaboration.create({
      data: {
        roomId,
        userId: invitedUser.id,
        role: role as any,
        inviteToken,
        invitedEmail: email,
      },
    });

    // In production: send email with invite link
    return { message: 'Invitation sent', inviteToken };
  }

  async listMembers(roomId: string, userId: string) {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');

    const hasAccess = room.ownerId === userId ||
      await this.prisma.collaboration.findFirst({ where: { roomId, userId, isAccepted: true } });

    if (!hasAccess) throw new ForbiddenException('Access denied');

    return this.prisma.collaboration.findMany({
      where: { roomId },
      include: { user: { select: { id: true, name: true, email: true, avatar: true } } },
    });
  }

  async removeMember(roomId: string, ownerId: string, targetUserId: string) {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.ownerId !== ownerId) throw new ForbiddenException('Only owner can remove members');

    await this.prisma.collaboration.deleteMany({ where: { roomId, userId: targetUserId } });
    return { message: 'Member removed' };
  }

  async acceptInvite(token: string, userId: string) {
    const collab = await this.prisma.collaboration.findUnique({ where: { inviteToken: token } });
    if (!collab) throw new NotFoundException('Invalid invite token');
    if (collab.userId !== userId) throw new ForbiddenException('Invite is for a different user');

    return this.prisma.collaboration.update({
      where: { id: collab.id },
      data: { isAccepted: true, joinedAt: new Date(), inviteToken: null },
    });
  }
}
