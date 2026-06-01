import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class FurnitureService {
  constructor(private prisma: PrismaService) {}

  async findAll(params: { category?: string; search?: string; style?: string; page?: number; limit?: number }) {
    const { category, search, style, page = 1, limit = 24 } = params;
    const skip = (page - 1) * limit;

    const where: any = { isActive: true };
    if (category) where.category = category;
    if (search) where.name = { contains: search, mode: 'insensitive' };
    if (style) where.style = { has: style };

    const [items, total] = await Promise.all([
      this.prisma.furnitureItem.findMany({ where, skip, take: limit, orderBy: { name: 'asc' } }),
      this.prisma.furnitureItem.count({ where }),
    ]);

    return { data: items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const item = await this.prisma.furnitureItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Furniture not found');
    return item;
  }

  async getCategories() {
    const items = await this.prisma.furnitureItem.groupBy({
      by: ['category'],
      _count: { category: true },
      where: { isActive: true },
    });
    return items.map((i) => ({ name: i.category, count: i._count.category }));
  }

  async getFavorites(userId: string) {
    const favs = await this.prisma.favoriteFurniture.findMany({
      where: { userId },
      include: { furniture: true },
    });
    return favs.map((f) => f.furniture);
  }

  async toggleFavorite(userId: string, furnitureId: string) {
    const existing = await this.prisma.favoriteFurniture.findUnique({
      where: { userId_furnitureId: { userId, furnitureId } },
    });

    if (existing) {
      await this.prisma.favoriteFurniture.delete({
        where: { userId_furnitureId: { userId, furnitureId } },
      });
      return { isFavorite: false };
    } else {
      await this.prisma.favoriteFurniture.create({ data: { userId, furnitureId } });
      return { isFavorite: true };
    }
  }
}
