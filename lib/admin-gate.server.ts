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
  "d362e0488cbbd95edb14ebe58d99b6df:329bb4087cfb3e86fbd2d62d243fbca80e4778709f6f217ef2eb3bbcb733ac94";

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
