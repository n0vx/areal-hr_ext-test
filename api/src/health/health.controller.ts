import { Controller, Get, Inject, Logger } from '@nestjs/common';
import { Pool } from 'pg';

import { PG_POOL } from '../database/database.module';

export interface HealthResponse {
  status: 'ok' | 'degraded';
  database: 'up' | 'down';
  timestamp: string;
}

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  /** Проверка живости API и доступности БД. Используется в docker-compose и на фронтенде. */
  @Get()
  async check(): Promise<HealthResponse> {
    const timestamp = new Date().toISOString();

    try {
      await this.pool.query('SELECT 1');
      return { status: 'ok', database: 'up', timestamp };
    } catch (error) {
      this.logger.warn(`БД недоступна: ${(error as Error).message}`);
      return { status: 'degraded', database: 'down', timestamp };
    }
  }
}
