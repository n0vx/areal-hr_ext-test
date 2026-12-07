import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.setGlobalPrefix('api');
  app.enableCors({ origin: true, credentials: true });
  app.enableShutdownHooks();

  const port = Number(config.get('API_PORT') ?? 3000);

  await app.listen(port, '0.0.0.0');
  Logger.log(`API доступен на http://localhost:${port}/api/health`, 'Bootstrap');
}

void bootstrap();
