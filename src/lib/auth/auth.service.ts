import { Injectable } from '@nestjs/common';
import { createAuthClient } from 'better-auth/client';
import { AuthService as NestAuthService } from '@thallesp/nestjs-better-auth';

@Injectable()
export class AuthService {
  constructor(private readonly nestAuthService: NestAuthService) {}

  get authClient() {
    return createAuthClient({
      baseURL: process.env.BETTER_AUTH_URL,
    });
  }

  get instance() {
    return this.nestAuthService.instance;
  }
}
