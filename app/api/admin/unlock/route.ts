import { NextResponse } from "next/server";
import { isValidAdminPassword } from "@/lib/admin-gate.server";

/** Check the password typed on /admin. */
export async function POST(req: Request) {
  let password: unknown;
  try {
    password = ((await req.json()) as { password?: unknown } | null)?.password;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof password !== "string" || !(await isValidAdminPassword(password))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}
