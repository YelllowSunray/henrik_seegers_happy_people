import "server-only";
import { scrypt, timingSafeEqual } from "node:crypto";
import { ADMIN_PASSWORD_HEADER } from "@/lib/admin-gate";
import { verifyBearerUser } from "@/lib/auth-server";

/**
 * scrypt "salt:hash" of the admin password. The repo is public, so never put
 * the password itself here. New value:
 * node -e 'const c=require("crypto"),s=c.randomBytes(16);console.log(s.toString("hex")+":"+c.scryptSync(process.argv[1],s,32).toString("hex"))' NEW_PASSWORD
 */
const ADMIN_PASSWORD_HASH =
  "99640f20689bffc90c27856e7844ea7b:7cac81caa1097a2a6524209362576d510dc5c2d9e41e6f78edb0716a6f187ef0";

export async function isValidAdminPassword(
  password: string | null | undefined,
): Promise<boolean> {
  const value = (password ?? "").trim();
  if (!value || value.length > 200) return false;
  const [salt, hash] = ADMIN_PASSWORD_HASH.split(":");
  const expected = Buffer.from(hash!, "hex");
  const actual = await new Promise<Buffer>((resolve, reject) => {
    scrypt(value, Buffer.from(salt!, "hex"), expected.length, (err, key) =>
      err ? reject(err) : resolve(key),
    );
  });
  return timingSafeEqual(actual, expected);
}

/** Admin password, or a signed-in allowlisted admin. Always await this. */
export async function requireAdmin(req: Request): Promise<boolean> {
  if (await isValidAdminPassword(req.headers.get(ADMIN_PASSWORD_HEADER))) {
    return true;
  }
  const caller = await verifyBearerUser(req.headers.get("authorization"));
  return Boolean(caller?.isAdmin);
}
