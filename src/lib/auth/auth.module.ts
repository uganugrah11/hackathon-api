import { Global, Module } from '@nestjs/common';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';

import { PrismaModule } from '../database/prisma.module';
import { PrismaService } from '../database/prisma.service';
import { createAuthInstance } from './auth.config';
import { AuthService } from './auth.service';

@Global()
@Module({
  imports: [
    PrismaModule,
    BetterAuthModule.forRootAsync({
      imports: [PrismaModule],
      inject: [PrismaService],
      useFactory: (prisma: PrismaService) => ({
        auth: createAuthInstance(prisma),
      }),
    }),
  ],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
