import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AIService } from './ai.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AIController {
  constructor(private ai: AIService) {}

  @Post('layout')
  generateLayout(@Request() req: any, @Body() body: any) {
    return this.ai.generateLayout(req.user.sub, body);
  }

  @Post('palette')
  generatePalette(@Request() req: any, @Body() body: any) {
    return this.ai.generatePalette(req.user.sub, body);
  }

  @Post('furniture-suggest')
  suggestFurniture(@Request() req: any, @Body() body: any) {
    return this.ai.suggestFurniture(req.user.sub, body);
  }

  @Post('chat')
  chat(@Request() req: any, @Body() body: { messages: any[]; context: any }) {
    return this.ai.chat(req.user.sub, body.messages, body.context);
  }

  @Get('history')
  getHistory(@Request() req: any) {
    return this.ai.getHistory(req.user.sub);
  }
}
