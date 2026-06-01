import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { IsOptional, IsString, MaxLength } from 'class-validator';

class UpdateProfileDto {
  @IsOptional() @IsString() @MaxLength(50) name?: string;
  @IsOptional() @IsString() avatar?: string;
}

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('profile')
  getProfile(@Request() req: any) {
    return this.users.getProfile(req.user.sub);
  }

  @Patch('profile')
  updateProfile(@Request() req: any, @Body() dto: UpdateProfileDto) {
    return this.users.updateProfile(req.user.sub, dto);
  }

  @Get('dashboard')
  getDashboard(@Request() req: any) {
    return this.users.getDashboard(req.user.sub);
  }

  @Get('activity')
  getActivity(@Request() req: any) {
    return this.users.getActivity(req.user.sub);
  }
}
