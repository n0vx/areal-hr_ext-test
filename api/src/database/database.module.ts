import { Global, Inject, Logger, Module, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

/**
 * Единый пул соединений с PostgreSQL.
 * Дальше репозитории/сервисы будут внедрять его через @Inject(PG_POOL).
 */
@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: (config: ConfigService): Pool => {
        const pool = new Pool({
          connectionString: config.get<string>('DATABASE_URL'),
          max: Number(config.get('PG_POOL_MAX') ?? 10),
        });

        pool.on('error', (error) => {
          Logger.error(`Ошибка простаивающего клиента: ${error.message}`, 'PG_POOL');
        });

        return pool;
      },
    },
  ],
  exports: [PG_POOL],
})
export class DatabaseModule implements OnModuleDestroy {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
