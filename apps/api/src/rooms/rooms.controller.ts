import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { SaveLayoutDto } from './dto/save-layout.dto';

@Controller('rooms')
@UseGuards(JwtAuthGuard)
export class RoomsController {
  constructor(private rooms: RoomsService) {}

  @Get()
  findAll(@Request() req: any, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.rooms.findAll(req.user.sub, +page, +limit);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.rooms.findOne(id, req.user.sub);
  }

  @Post()
  create(@Request() req: any, @Body() dto: CreateRoomDto) {
    return this.rooms.create(req.user.sub, dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Request() req: any, @Body() dto: UpdateRoomDto) {
    return this.rooms.update(id, req.user.sub, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.rooms.remove(id, req.user.sub);
  }

  @Post(':id/layout')
  saveLayout(@Param('id') id: string, @Request() req: any, @Body() dto: SaveLayoutDto) {
    return this.rooms.saveLayout(id, req.user.sub, dto);
  }

  @Post(':id/duplicate')
  duplicate(@Param('id') id: string, @Request() req: any) {
    return this.rooms.duplicate(id, req.user.sub);
  }
}
