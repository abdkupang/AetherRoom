import { Injectable, HttpException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../common/prisma.service';
import axios from 'axios';

@Injectable()
export class AIService {
  private aiUrl: string;

  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
  ) {
    this.aiUrl = this.config.get('AI_SERVICE_URL', 'http://localhost:8000');
  }

  private async callAI(endpoint: string, data: any) {
    try {
      const response = await axios.post(`${this.aiUrl}${endpoint}`, data, { timeout: 60000 });
      return response.data;
    } catch (error: any) {
      throw new HttpException(
        error.response?.data?.detail || 'AI service error',
        error.response?.status || 500,
      );
    }
  }

  async generateLayout(userId: string, params: any) {
    const result = await this.callAI('/ai/layout', params);

    await this.prisma.aIGeneration.create({
      data: {
        userId,
        type: 'LAYOUT',
        prompt: JSON.stringify(params),
        result,
        tokens: result.tokens_used || 0,
      },
    });

    return result;
  }

  async generatePalette(userId: string, params: any) {
    const result = await this.callAI('/ai/palette', params);

    await this.prisma.aIGeneration.create({
      data: {
        userId,
        type: 'PALETTE',
        prompt: JSON.stringify(params),
        result,
        tokens: result.tokens_used || 0,
      },
    });

    return result;
  }

  async suggestFurniture(userId: string, params: any) {
    const result = await this.callAI('/ai/furniture-suggest', params);
    return result;
  }

  async chat(userId: string, messages: any[], context: any) {
    const result = await this.callAI('/ai/chat', { messages, context });
    return result;
  }

  async getHistory(userId: string) {
    return this.prisma.aIGeneration.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}
