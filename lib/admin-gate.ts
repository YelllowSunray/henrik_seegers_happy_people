/** Shared admin gate (password-only). The password itself is checked in admin-gate.server.ts. */
export const ADMIN_SESSION_KEY = "hp_admin_password";
export const ADMIN_PASSWORD_HEADER = "x-admin-password";

/** Password the admin typed in this tab, after the server accepted it. */
export function readAdminPassword(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY);
  } catch {
    return null;
  }
}
