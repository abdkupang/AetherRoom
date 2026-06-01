import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { SaveLayoutDto } from './dto/save-layout.dto';

@Injectable()
export class RoomsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [rooms, total] = await Promise.all([
      this.prisma.room.findMany({
        where: {
          OR: [
            { ownerId: userId },
            { collaborations: { some: { userId, isAccepted: true } } },
          ],
        },
        include: {
          layouts: { where: { isActive: true }, take: 1 },
          collaborations: { where: { isAccepted: true }, select: { userId: true, role: true } },
          _count: { select: { layouts: true } },
        },
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.room.count({ where: { ownerId: userId } }),
    ]);

    return {
      data: rooms,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: string, userId: string) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: {
        layouts: { where: { isActive: true }, take: 1 },
        collaborations: { include: { user: { select: { id: true, name: true, email: true, avatar: true } } } },
        owner: { select: { id: true, name: true, avatar: true } },
      },
    });

    if (!room) throw new NotFoundException('Room not found');

    const hasAccess = room.ownerId === userId ||
      room.isPublic ||
      room.collaborations.some((c) => c.userId === userId && c.isAccepted);

    if (!hasAccess) throw new ForbiddenException('Access denied');

    return room;
  }

  async create(userId: string, dto: CreateRoomDto) {
    const room = await this.prisma.room.create({
      data: {
        name: dto.name,
        description: dto.description,
        style: dto.style,
        ownerId: userId,
        layouts: {
          create: {
            name: 'Main Layout',
            layoutData: {
              roomConfig: {
                width: dto.width || 500,
                height: dto.height || 400,
                wallColor: '#f5f0e8',
                floorColor: '#d4c4a0',
                floorTexture: 'wood',
                wallTexture: 'plain',
                ambientLight: 0.8,
                lightColor: '#ffffff',
              },
              items: [],
            },
            isActive: true,
          },
        },
      },
      include: { layouts: true },
    });

    await this.prisma.activity.create({
      data: { userId, roomId: room.id, action: 'room.created', detail: { roomName: room.name } },
    });

    return room;
  }

  async update(id: string, userId: string, dto: UpdateRoomDto) {
    const room = await this.prisma.room.findUnique({ where: { id } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.ownerId !== userId) throw new ForbiddenException('Only owner can update room');

    return this.prisma.room.update({ where: { id }, data: dto });
  }

  async remove(id: string, userId: string) {
    const room = await this.prisma.room.findUnique({ where: { id } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.ownerId !== userId) throw new ForbiddenException('Only owner can delete room');

    await this.prisma.room.delete({ where: { id } });
    return { message: 'Room deleted successfully' };
  }

  async saveLayout(id: string, userId: string, dto: SaveLayoutDto) {
    const room = await this.prisma.room.findUnique({ where: { id } });
    if (!room) throw new NotFoundException('Room not found');

    const hasEditAccess = room.ownerId === userId ||
      await this.prisma.collaboration.findFirst({
        where: { roomId: id, userId, isAccepted: true, role: { in: ['OWNER', 'EDITOR'] } },
      });

    if (!hasEditAccess) throw new ForbiddenException('No edit access');

    // Get next version number
    const lastLayout = await this.prisma.roomLayout.findFirst({
      where: { roomId: id },
      orderBy: { version: 'desc' },
    });
    const version = (lastLayout?.version ?? 0) + 1;

    // Deactivate old active layout
    await this.prisma.roomLayout.updateMany({
      where: { roomId: id, isActive: true },
      data: { isActive: false },
    });

    const layout = await this.prisma.roomLayout.create({
      data: {
        roomId: id,
        version,
        name: dto.name || `Layout v${version}`,
        layoutData: dto.layout as any,
        isActive: true,
      },
    });

    await this.prisma.room.update({ where: { id }, data: { updatedAt: new Date() } });
    await this.prisma.activity.create({
      data: { userId, roomId: id, action: 'layout.saved', detail: { version } },
    });

    return layout;
  }

  async duplicate(id: string, userId: string) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: { layouts: { where: { isActive: true }, take: 1 } },
    });
    if (!room) throw new NotFoundException('Room not found');

    const newRoom = await this.prisma.room.create({
      data: {
        name: `${room.name} (Copy)`,
        description: room.description,
        style: room.style,
        ownerId: userId,
        layouts: room.layouts[0]
          ? {
              create: {
                name: 'Main Layout',
                layoutData: room.layouts[0].layoutData as any,
                isActive: true,
              },
            }
          : undefined,
      },
    });

    return newRoom;
  }
}
