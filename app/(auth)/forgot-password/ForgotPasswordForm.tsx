"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordRequest } from "@/src/auth/api";
import { Mail, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { useAuthRecoveryCopy } from "@/src/hooks/useLocalizedCopy";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { cn } from "@/lib/utils";
import { AuthErrorAlert } from "@/src/components/auth/AuthErrorAlert";
import { AUTH_INPUT_CLASS, AUTH_LABEL_CLASS } from "@/src/components/auth/authStyles";

export function ForgotPasswordForm() {
  const copy = useAuthRecoveryCopy();
  const { locale } = useUiLocale();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await forgotPasswordRequest(email.trim());
      setSent(true);
    } catch {
      setError(copy.sendError);
    } finally {
      setLoading(false);
    }
  };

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
            {copy.forgotTitle}
          </h1>
          <p className="text-pretty text-[15px] font-medium leading-relaxed text-slate-700">
            {copy.forgotSub}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-card shadow-[0_16px_48px_rgba(15,23,42,0.07)]">
          <div className="p-5 sm:p-6">
            {sent ? (
              <div className="space-y-4 text-center">
                <p className="text-sm font-medium leading-relaxed text-slate-700">
                  {copy.sentBody(email)}
                </p>
                <p className="text-xs font-semibold text-slate-500">{copy.sentSecurity}</p>
                <Button
                  asChild
                  className="h-13 w-full rounded-2xl border-b-4 border-primary bg-accent font-extrabold text-accent-foreground hover:bg-accent/90"
                >
                  <Link href={`/verify-reset-otp?email=${encodeURIComponent(email)}`}>
                    {copy.enterCode}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="forgot-email" className={AUTH_LABEL_CLASS}>
                    {copy.emailLabel}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="forgot-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.emailPlaceholder}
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
                      {copy.sending}
                    </>
                  ) : (
                    copy.sendCode
                  )}
                </Button>
              </form>
            )}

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
