/**
 * File ini untuk apa:
 * Membuat SATU koneksi Prisma ke PostgreSQL (Supabase) yang dipakai seluruh server.
 * Saat `next dev`, file bisa dimuat ulang berkali-kali; koneksi disimpan di
 * `globalThis` supaya tidak membuat koneksi baru setiap muat ulang.
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/** Membuat koneksi baru dari DATABASE_URL di file .env. */
function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    // Supabase mewajibkan SSL; lokal (localhost) tidak perlu.
    ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL ?? "") ? false : { rejectUnauthorized: false },
  });
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** Objek `db` inilah yang dipakai di semua service untuk membaca/menulis database. */
export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
