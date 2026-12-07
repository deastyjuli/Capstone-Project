import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash("iin12345", 10);

  await prisma.user.upsert({
    where: { username: "bapakiin" },
    update: {},
    create: {
      username: "bapakiin",
      password: hashedPassword,
      nama_pemilik: "Bapak Iin",
    },
  });

  // Kategori awal sebagai contoh (penjual tetap bebas menambah kategori baru di aplikasi)
  const kategoriAwal = [
    "Mie",
    "Beras",
    "Tepung / Sagu",
    "Minuman Gelasan",
    "Deterjen",
    "Gula",
    "Snack",
  ];

  for (const nama of kategoriAwal) {
    await prisma.kategori.upsert({
      where: { nama_kategori: nama },
      update: {},
      create: { nama_kategori: nama },
    });
  }

  console.log("Seeding selesai: User 'bapakiin' (pass: iin12345) dan kategori awal siap.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });