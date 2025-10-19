import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { MsModule } from './ms/ms.module';

@Module({ imports: [HealthModule, MsModule] })
export class AppModule {}
