import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { managerRepository } from "../repositories/manager.repository";
import { auditLogService } from "./auditLog.service";
import { ApiError } from "../utils/ApiError";
import type { JwtPayload } from "../types";
import type { ChangePasswordInput, LoginInput, RegisterInput } from "../schemas/auth.schema";

function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions);
}

function toPublicManager(manager: { id: string; name: string; email: string; role: string }) {
  return { id: manager.id, name: manager.name, email: manager.email, role: manager.role };
}

export const authService = {
  /**
   * Registration is only allowed while there is no Clinic Manager account
   * yet (first-run setup on a fresh install), OR when performed by an
   * already-authenticated admin/manager (handled at the route level).
   * This keeps the offline app from exposing an open public signup form.
   */
  async register(input: RegisterInput) {
    const existing = await managerRepository.findByEmail(input.email);
    if (existing) throw ApiError.conflict("An account with this email already exists");

    const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_SALT_ROUNDS);
    const manager = await managerRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
    });

    await auditLogService.record(manager, "create", "auth", manager.id, { email: manager.email });

    return toPublicManager(manager);
  },

  async login(input: LoginInput) {
    const manager = await managerRepository.findByEmail(input.email);
    if (!manager || !manager.isActive) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(input.password, manager.passwordHash);
    if (!passwordMatches) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    await managerRepository.touchLastLogin(manager.id);

    const token = signToken({
      sub: manager.id,
      name: manager.name,
      email: manager.email,
      role: manager.role,
    });

    await auditLogService.record(manager, "login", "auth", manager.id);

    return { token, user: toPublicManager(manager) };
  },

  async logout(actor: { id: string; name: string; email: string }) {
    await auditLogService.record(actor, "logout", "auth", actor.id);
  },

  async changePassword(managerId: string, input: ChangePasswordInput) {
    const manager = await managerRepository.findById(managerId);
    if (!manager) throw ApiError.notFound("Account not found");

    const matches = await bcrypt.compare(input.currentPassword, manager.passwordHash);
    if (!matches) throw ApiError.badRequest("Current password is incorrect");

    const newHash = await bcrypt.hash(input.newPassword, env.BCRYPT_SALT_ROUNDS);
    await managerRepository.updatePassword(managerId, newHash);

    await auditLogService.record(manager, "change_password", "auth", manager.id);
  },

  async me(managerId: string) {
    const manager = await managerRepository.findById(managerId);
    if (!manager) throw ApiError.notFound("Account not found");
    return toPublicManager(manager);
  },

  async hasAnyManager(): Promise<boolean> {
    return (await managerRepository.count()) > 0;
  },
};
