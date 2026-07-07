import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './lib/auth/auth.module';
import { AppArcjetModule } from './lib/security/arcjet.module';

@Module({
  imports: [AppArcjetModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
