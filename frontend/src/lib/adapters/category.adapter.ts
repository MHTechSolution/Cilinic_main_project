import type { Category } from "@/lib/types";
import type { BackendCategory } from "@/lib/api/categories";

export function toFrontendCategory(dto: BackendCategory): Category {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description ?? undefined,
    createdAt: dto.createdAt,
  };
}
