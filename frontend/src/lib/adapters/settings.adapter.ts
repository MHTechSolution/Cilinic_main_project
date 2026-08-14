import type { ClinicSettings } from "@/lib/types";
import type { BackendSettings } from "@/lib/api/settings";

export function toFrontendSettings(dto: BackendSettings): ClinicSettings {
  return {
    clinicName: dto.clinicName,
    logo: dto.logoPath ?? null,
    managerName: dto.managerName,
    phone: dto.phone,
    email: dto.email,
    address: dto.address,
    theme: dto.theme,
    language: dto.language,
  };
}

export function toBackendSettingsPayload(patch: Partial<ClinicSettings>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (patch.clinicName !== undefined) out.clinicName = patch.clinicName;
  if (patch.managerName !== undefined) out.managerName = patch.managerName;
  if (patch.phone !== undefined) out.phone = patch.phone;
  if (patch.email !== undefined) out.email = patch.email;
  if (patch.address !== undefined) out.address = patch.address;
  if (patch.logo !== undefined) out.logoPath = patch.logo;
  if (patch.theme !== undefined) out.theme = patch.theme;
  if (patch.language !== undefined) out.language = patch.language;
  return out;
}
