import { PrismaClient } from '@prisma/client'

declare global {
  var prisma: PrismaClient | undefined
}

export const db = globalThis.prisma || new PrismaClient() //na ovaj nacin stopiramo da ne pravimo uvek novi client kada se svaki put refresh stranica


if (process.env.NODE_ENV !== 'production') globalThis.prisma = db
