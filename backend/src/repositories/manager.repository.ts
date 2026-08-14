import { prisma } from "../database/prisma";

export const managerRepository = {
  findByEmail(email: string) {
    return prisma.clinicManager.findUnique({ where: { email: email.toLowerCase() } });
  },

  findById(id: string) {
    return prisma.clinicManager.findUnique({ where: { id } });
  },

  count() {
    return prisma.clinicManager.count();
  },

  create(data: { name: string; email: string; passwordHash: string; role?: string }) {
    return prisma.clinicManager.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        role: data.role ?? "manager",
      },
    });
  },

  updatePassword(id: string, passwordHash: string) {
    return prisma.clinicManager.update({ where: { id }, data: { passwordHash } });
  },

  touchLastLogin(id: string) {
    return prisma.clinicManager.update({ where: { id }, data: { lastLoginAt: new Date() } });
  },
};
