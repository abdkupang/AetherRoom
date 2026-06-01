import { Controller, Get, Post, Param, Query, UseGuards, Request } from '@nestjs/common';
import { FurnitureService } from './furniture.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('furniture')
@UseGuards(JwtAuthGuard)
export class FurnitureController {
  constructor(private furniture: FurnitureService) {}

  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('style') style?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 24,
  ) {
    return this.furniture.findAll({ category, search, style, page: +page, limit: +limit });
  }

  @Get('categories')
  getCategories() {
    return this.furniture.getCategories();
  }

  @Get('favorites')
  getFavorites(@Request() req: any) {
    return this.furniture.getFavorites(req.user.sub);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.furniture.findOne(id);
  }

  @Post(':id/favorite')
  toggleFavorite(@Param('id') id: string, @Request() req: any) {
    return this.furniture.toggleFavorite(req.user.sub, id);
  }
}
