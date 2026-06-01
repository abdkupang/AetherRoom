import { Controller, Get, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CollaborationService } from './collaboration.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { IsEmail, IsIn, IsString } from 'class-validator';

class InviteDto {
  @IsEmail() email: string;
  @IsIn(['EDITOR', 'VIEWER']) role: 'EDITOR' | 'VIEWER';
}

@Controller('collaboration')
@UseGuards(JwtAuthGuard)
export class CollaborationController {
  constructor(private collab: CollaborationService) {}

  @Post(':roomId/invite')
  invite(@Param('roomId') roomId: string, @Request() req: any, @Body() dto: InviteDto) {
    return this.collab.invite(roomId, req.user.sub, dto.email, dto.role);
  }

  @Get(':roomId/members')
  listMembers(@Param('roomId') roomId: string, @Request() req: any) {
    return this.collab.listMembers(roomId, req.user.sub);
  }

  @Delete(':roomId/members/:userId')
  removeMember(@Param('roomId') roomId: string, @Param('userId') userId: string, @Request() req: any) {
    return this.collab.removeMember(roomId, req.user.sub, userId);
  }

  @Post('accept/:token')
  acceptInvite(@Param('token') token: string, @Request() req: any) {
    return this.collab.acceptInvite(token, req.user.sub);
  }
}
