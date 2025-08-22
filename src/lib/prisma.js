import { PrismaClient } from '@prisma/client';

let prisma;

// Prevent multiple instances in development (Next.js hot reload)
if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // Attach to global so it's reused on hot reloads
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export { prisma };
