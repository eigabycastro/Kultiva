import { PrismaClient } from '@prisma/client'

// Uma única instância do Prisma para toda a API (queries parametrizadas = proteção contra SQL Injection)
export const prisma = globalThis.__kultivaPrisma ?? new PrismaClient({
  // a foto (bytes) só é lida na rota da imagem; nas listas viria junto de cada oferta à toa
  omit: { produto: { imagem: true } },
})
if (process.env.NODE_ENV !== 'production') globalThis.__kultivaPrisma = prisma
