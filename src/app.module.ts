import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppArcjetModule } from './lib/security/arcjet.module';

@Module({
  imports: [AppArcjetModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
