import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, avatar: true, role: true, plan: true, createdAt: true },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(userId: string, data: { name?: string; avatar?: string }) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: { id: true, email: true, name: true, avatar: true, role: true, plan: true },
    });
  }

  async getDashboard(userId: string) {
    const [roomCount, aiCount, recentActivity, collaborationCount] = await Promise.all([
      this.prisma.room.count({ where: { ownerId: userId } }),
      this.prisma.aIGeneration.count({ where: { userId } }),
      this.prisma.activity.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { room: { select: { id: true, name: true } } },
      }),
      this.prisma.collaboration.count({ where: { userId, isAccepted: true } }),
    ]);

    return { roomCount, aiCount, recentActivity, collaborationCount };
  }

  async getActivity(userId: string) {
    return this.prisma.activity.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { room: { select: { id: true, name: true } } },
    });
  }
}
