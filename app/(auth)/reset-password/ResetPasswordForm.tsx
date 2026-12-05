"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetPasswordWithToken } from "@/src/auth/api";
import { Lock, ArrowLeft, Loader2 } from "lucide-react";
import { useAuthRecoveryCopy } from "@/src/hooks/useLocalizedCopy";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { cn } from "@/lib/utils";
import { AuthErrorAlert } from "@/src/components/auth/AuthErrorAlert";
import { AUTH_INPUT_CLASS, AUTH_LABEL_CLASS } from "@/src/components/auth/authStyles";

const RESET_TOKEN_KEY = "gamlish_password_reset_token";

export function ResetPasswordForm() {
  const router = useRouter();
  const copy = useAuthRecoveryCopy();
  const { locale } = useUiLocale();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = sessionStorage.getItem(RESET_TOKEN_KEY);
    setToken(t);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError(copy.minLength);
      return;
    }
    if (password !== confirm) {
      setError(copy.mismatch);
      return;
    }
    const t = sessionStorage.getItem(RESET_TOKEN_KEY);
    if (!t) {
      setError(copy.sessionExpired);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await resetPasswordWithToken(t, password);
      sessionStorage.removeItem(RESET_TOKEN_KEY);
      router.replace("/login?reset=1");
    } catch (err) {
      const msg = err instanceof Error ? err.message : copy.resetFailed;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (token === null) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <Loader2 className="h-8 w-8 animate-spin text-accent" aria-hidden />
        <p className="sr-only">{copy.loading}</p>
      </div>
    );
  }

  if (!token) {
    return (
      <div
        className={cn(
          "relative flex min-h-dvh items-center justify-center px-4",
          locale === "bn" && "font-bengali",
        )}
        lang={locale === "bn" ? "bn" : "en"}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-10%,rgba(30,58,138,0.08),transparent_55%)]"
          aria-hidden
        />
        <div className="relative z-10 w-full max-w-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-card p-6 text-center shadow-[0_16px_48px_rgba(15,23,42,0.07)]">
          <p className="text-sm font-medium text-slate-700">{copy.noSessionBody}</p>
          <Button
            asChild
            className="mt-6 h-13 w-full rounded-2xl border-b-4 border-primary bg-accent font-extrabold text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/forgot-password">{copy.forgotLink}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex min-h-dvh items-center justify-center px-4 py-12",
        locale === "bn" && "font-bengali",
      )}
      lang={locale === "bn" ? "bn" : "en"}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-10%,rgba(30,58,138,0.08),transparent_55%)]"
        aria-hidden
      />
      <div className="relative z-10 w-full max-w-[420px] space-y-5">
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-balance text-[1.75rem] font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
            {copy.resetTitle}
          </h1>
          <p className="text-pretty text-[15px] font-medium leading-relaxed text-slate-700">
            {copy.resetSub}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-card shadow-[0_16px_48px_rgba(15,23,42,0.07)]">
          <div className="p-5 sm:p-6">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="new-pass" className={AUTH_LABEL_CLASS}>
                  {copy.newPassword}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <Input
                    id="new-pass"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={AUTH_INPUT_CLASS}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-pass" className={AUTH_LABEL_CLASS}>
                  {copy.confirmPassword}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <Input
                    id="confirm-pass"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={AUTH_INPUT_CLASS}
                  />
                </div>
              </div>
              {error ? <AuthErrorAlert message={error} /> : null}
              <Button
                type="submit"
                disabled={loading}
                className="h-13 w-full rounded-2xl border-b-4 border-primary bg-accent font-extrabold text-accent-foreground hover:bg-accent/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                    {copy.updating}
                  </>
                ) : (
                  copy.updatePassword
                )}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <Link
                href="/login"
                className="inline-flex items-center font-bold text-accent hover:underline"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                {copy.backSignIn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
