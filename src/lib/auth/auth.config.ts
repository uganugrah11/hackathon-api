import { betterAuth, type BetterAuthOptions } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaClient } from '../../generated/prisma/client';

export type AuthUserRole = 'PARTICIPANT' | 'ADMIN';

export function sanitizeSignUpRole(role?: string | null): AuthUserRole {
  return role === 'ADMIN' ? 'PARTICIPANT' : 'PARTICIPANT';
}

export function createAuthConfig(prisma: PrismaClient): BetterAuthOptions {
  return {
    appName: 'Hackathon API',
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: {
      db: prisma,
      provider: 'postgresql',
    },
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      disableSignUp: false,
      requireEmailVerification: false,
    },
    user: {
      modelName: 'user',
      additionalFields: {
        role: {
          type: 'string',
          defaultValue: 'PARTICIPANT',
          input: false,
          required: true,
        },
      },
    },
    plugins: [],
    trustedOrigins: [process.env.BETTER_AUTH_URL].filter(Boolean) as string[],
  };
}

export function createAuthInstance(prisma: PrismaClient) {
  return betterAuth({
    ...createAuthConfig(prisma),
    database: prismaAdapter(prisma, {
      provider: 'postgresql',
    }),
  });
}
