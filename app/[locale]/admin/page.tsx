"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { SiteHeader } from "@/components/site-header";
import { useAuth } from "@/components/auth-provider";
import { useRouter } from "@/i18n/navigation";

export default function AdminPage() {
  const t = useTranslations("admin");
  const { isRealAdmin, loading, unlockAdmin, setPreviewMode } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (loading || !isRealAdmin) return;
    setPreviewMode("off");
    router.replace("/", { locale: "nl", scroll: false });
  }, [loading, isRealAdmin, router, setPreviewMode]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      // On success isRealAdmin flips and the effect above opens the homepage.
      if (!(await unlockAdmin(inputRef.current?.value ?? ""))) {
        setError(t("wrongPassword"));
      }
    } catch {
      setError("Inloggen lukt nu niet. Probeer het opnieuw.");
    } finally {
      setBusy(false);
    }
  }

  if (loading || isRealAdmin) {
    return (
      <>
        <SiteHeader variant="solid" />
        <p className="p-16 text-center text-ink-soft">Beheer openen…</p>
      </>
    );
  }

  return (
    <>
      <SiteHeader variant="solid" />
      <div className="mx-auto max-w-md px-5 py-20">
        <h1 className="font-display text-center text-3xl text-ink">
          {t("title")}
        </h1>
        <p className="mt-3 text-center text-ink-soft">{t("signInHint")}</p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block text-sm font-medium text-ink">
            {t("password")}
            <input
              ref={inputRef}
              type="password"
              required
              autoComplete="current-password"
              className="mt-1.5 w-full border border-line bg-white px-3 py-3 text-base outline-none focus:border-accent"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-white hover:bg-accent-soft disabled:opacity-60"
          >
            Start CMS
          </button>
        </form>
      </div>
    </>
  );
}
