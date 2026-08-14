/**
 * Seed script — populates a fresh clinic.db with:
 *  - one Clinic Manager account (from .env, change the password after first login)
 *  - default Settings row
 *  - a few sample Categories, Suppliers, and Medicines (with stock history + audit logs)
 *
 * Run with: npm run seed
 * Safe to re-run: it skips creating records that already exist.
 */
import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSQLite3 } from "@prisma/adapter-better-sqlite3";
import { nextMedicineCode } from "../src/utils/codeGenerator";

const databaseUrl = process.env.DATABASE_URL ?? "file:./clinic.db";
const adapter = new PrismaBetterSQLite3({ url: databaseUrl.replace(/^file:/, "") });
const prisma = new PrismaClient({ adapter });

const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS ?? 12);

async function seedManager() {
  const email = (process.env.SEED_MANAGER_EMAIL ?? "manager@clinic.test").toLowerCase();
  const existing = await prisma.clinicManager.findUnique({ where: { email } });
  if (existing) {
    console.log(`✔ Clinic Manager already exists (${email}) — skipping`);
    return;
  }

  const passwordHash = await bcrypt.hash(process.env.SEED_MANAGER_PASSWORD ?? "ChangeMe@123", SALT_ROUNDS);
  await prisma.clinicManager.create({
    data: {
      name: process.env.SEED_MANAGER_NAME ?? "Clinic Manager",
      email,
      passwordHash,
      role: "admin",
    },
  });
  console.log(`✔ Created Clinic Manager account: ${email} (CHANGE THE PASSWORD after first login)`);
}

async function seedSettings() {
  const existing = await prisma.settings.findUnique({ where: { id: "default" } });
  if (existing) {
    console.log("✔ Settings row already exists — skipping");
    return;
  }
  await prisma.settings.create({
    data: {
      id: "default",
      clinicName: "MediCare Clinic",
      managerName: process.env.SEED_MANAGER_NAME ?? "Clinic Manager",
      phone: "+92 300 0000000",
      email: process.env.SEED_MANAGER_EMAIL ?? "manager@clinic.test",
      address: "123 Wellness Road, Karachi",
      theme: "system",
      language: "English",
    },
  });
  console.log("✔ Created default Settings row");
}

async function seedCategories() {
  const names = [
    { name: "Analgesics", description: "Pain relief medication" },
    { name: "Antibiotics", description: "Bacterial infection treatment" },
    { name: "Antihistamines", description: "Allergy relief medication" },
    { name: "Vitamins & Supplements", description: "Nutritional supplements" },
  ];

  const categories: Record<string, string> = {};
  for (const c of names) {
    const category = await prisma.category.upsert({
      where: { name: c.name },
      update: {},
      create: c,
    });
    categories[c.name] = category.id;
  }
  console.log(`✔ Ensured ${names.length} categories exist`);
  return categories;
}

async function seedSuppliers() {
  const suppliers = [
    {
      supplierName: "Getz Pharma",
      company: "Getz Pharma Pvt Ltd",
      phone: "+92 21 111111111",
      email: "sales@getzpharma.example",
      address: "Karachi, Pakistan",
      notes: "Primary local distributor",
    },
    {
      supplierName: "GSK Pakistan",
      company: "GlaxoSmithKline Pakistan Ltd",
      phone: "+92 21 222222222",
      email: "orders@gsk.example",
      address: "Karachi, Pakistan",
      notes: "",
    },
  ];

  const ids: string[] = [];
  for (const s of suppliers) {
    const existing = await prisma.supplier.findFirst({ where: { supplierName: s.supplierName } });
    if (existing) {
      ids.push(existing.id);
      continue;
    }
    const created = await prisma.supplier.create({ data: s });
    ids.push(created.id);
  }
  console.log(`✔ Ensured ${suppliers.length} suppliers exist`);
  return ids;
}

async function seedMedicines(categoryIds: Record<string, string>, supplierIds: string[]) {
  const existingCount = await prisma.medicine.count();
  if (existingCount > 0) {
    console.log(`✔ ${existingCount} medicine(s) already exist — skipping medicine seed`);
    return;
  }

  const today = new Date();
  const inDays = (days: number) => new Date(today.getTime() + days * 24 * 60 * 60 * 1000);

  const samples = [
    {
      medicineName: "Paracetamol 500mg",
      genericName: "Paracetamol",
      brandName: "Panadol",
      manufacturer: "GSK",
      company: "GSK Pakistan",
      categoryId: categoryIds["Analgesics"],
      supplierId: supplierIds[1],
      batchNumber: "BN-2026-001",
      manufacturingDate: inDays(-200),
      expiryDate: inDays(500),
      purchasePrice: 2.5,
      sellingPrice: 4.0,
      stockQuantity: 500,
      minimumStock: 100,
      unit: "tablets",
      storageLocation: "Shelf A1",
      barcode: "8964000000011",
      description: "Common pain and fever reliever",
    },
    {
      medicineName: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      brandName: "Amoxil",
      manufacturer: "Getz Pharma",
      company: "Getz Pharma Pvt Ltd",
      categoryId: categoryIds["Antibiotics"],
      supplierId: supplierIds[0],
      batchNumber: "BN-2026-014",
      manufacturingDate: inDays(-90),
      expiryDate: inDays(20), // expiring soon
      purchasePrice: 5.0,
      sellingPrice: 8.5,
      stockQuantity: 15,
      minimumStock: 50, // low stock
      unit: "capsules",
      storageLocation: "Shelf B2",
      barcode: "8964000000028",
      description: "Broad-spectrum antibiotic",
    },
    {
      medicineName: "Cetirizine 10mg",
      genericName: "Cetirizine",
      brandName: "Zyrtec",
      manufacturer: "GSK",
      company: "GSK Pakistan",
      categoryId: categoryIds["Antihistamines"],
      supplierId: supplierIds[1],
      batchNumber: "BN-2025-077",
      manufacturingDate: inDays(-400),
      expiryDate: inDays(-10), // already expired
      purchasePrice: 3.0,
      sellingPrice: 5.5,
      stockQuantity: 40,
      minimumStock: 30,
      unit: "tablets",
      storageLocation: "Shelf C1",
      barcode: "8964000000035",
      description: "Allergy relief antihistamine",
    },
    {
      medicineName: "Vitamin C 1000mg",
      genericName: "Ascorbic Acid",
      brandName: "Cecon",
      manufacturer: "Getz Pharma",
      company: "Getz Pharma Pvt Ltd",
      categoryId: categoryIds["Vitamins & Supplements"],
      supplierId: supplierIds[0],
      batchNumber: "BN-2026-090",
      manufacturingDate: inDays(-30),
      expiryDate: inDays(700),
      purchasePrice: 6.0,
      sellingPrice: 10.0,
      stockQuantity: 200,
      minimumStock: 50,
      unit: "tablets",
      storageLocation: "Shelf D1",
      barcode: "8964000000042",
      description: "Immune system support supplement",
    },
  ];

  let lastCode: string | null = null;
  for (const sample of samples) {
    const medicineCode = nextMedicineCode(lastCode);
    lastCode = medicineCode;

    const medicine = await prisma.medicine.create({
      data: { ...sample, medicineCode, status: "active" },
    });

    if (medicine.stockQuantity > 0) {
      await prisma.stockHistory.create({
        data: {
          medicineId: medicine.id,
          changeType: "increase",
          quantity: medicine.stockQuantity,
          reason: "Purchased",
          note: "Initial stock (seed data)",
        },
      });
    }

    await prisma.auditLog.create({
      data: {
        user: "system-seed",
        action: "create",
        entity: "medicine",
        entityId: medicine.id,
        details: JSON.stringify({ medicineCode, medicineName: medicine.medicineName }),
      },
    });
  }

  console.log(`✔ Created ${samples.length} sample medicines (one expired, one low stock, one expiring soon)`);
}

async function main() {
  console.log("Seeding clinic.db ...");
  await seedManager();
  await seedSettings();
  const categoryIds = await seedCategories();
  const supplierIds = await seedSuppliers();
  await seedMedicines(categoryIds, supplierIds);
  console.log("Seeding complete.");
}

main()
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
