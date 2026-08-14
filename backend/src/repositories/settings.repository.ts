import { prisma } from "../database/prisma";
import type { UpdateSettingsInput } from "../schemas/settings.schema";

const SETTINGS_ID = "default";

export const settingsRepository = {
  async get() {
    const existing = await prisma.settings.findUnique({ where: { id: SETTINGS_ID } });
    if (existing) return existing;
    // Self-heal: create the singleton row with defaults if it is missing
    // (e.g. database created outside of the seed script).
    return prisma.settings.create({ data: { id: SETTINGS_ID } });
  },

  async update(data: UpdateSettingsInput) {
    await this.get(); // ensure the row exists
    return prisma.settings.update({ where: { id: SETTINGS_ID }, data });
  },
};
