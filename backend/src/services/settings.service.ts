import { settingsRepository } from "../repositories/settings.repository";
import { auditLogService } from "./auditLog.service";
import type { AuthenticatedUser } from "../types";
import type { UpdateSettingsInput } from "../schemas/settings.schema";

export const settingsService = {
  get() {
    return settingsRepository.get();
  },

  async update(actor: AuthenticatedUser, input: UpdateSettingsInput) {
    const settings = await settingsRepository.update(input);
    await auditLogService.record(actor, "update", "settings", settings.id, { changes: input });
    return settings;
  },
};
