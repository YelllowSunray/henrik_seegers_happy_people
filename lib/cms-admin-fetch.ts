import { ADMIN_PASSWORD_HEADER, readAdminPassword } from "@/lib/admin-gate";
import { getClientAuth, isFirebaseConfigured } from "@/lib/firebase/client";

export {
  adminSaveError,
  isAdminCreateSuccess,
  readAdminJson,
  type AdminJson,
} from "@/lib/admin-save";

/** Client helper: typed admin password, or the signed-in admin account → admin API. */
export async function cmsAdminFetch(
  input: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  const password = readAdminPassword();
  if (password) headers.set(ADMIN_PASSWORD_HEADER, password);
  const user = isFirebaseConfigured ? getClientAuth().currentUser : null;
  if (user) headers.set("Authorization", `Bearer ${await user.getIdToken()}`);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  return fetch(input, { ...init, headers });
}
