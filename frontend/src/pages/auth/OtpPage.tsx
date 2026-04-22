import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { useResendOtp, useVerifyOtp } from "@/features/auth/hooks";

export default function OtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeState = location.state as { username?: unknown } | null;
  const username =
    typeof routeState?.username === "string" ? routeState.username : "";
  const [otp, setOtp] = useState("");
  const verifyOtp = useVerifyOtp();
  const resendOtp = useResendOtp();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    verifyOtp.mutate({ username, otp }, { onSuccess: () => navigate("/login") });
  }

  if (!username) {
    return (
      <main className="mx-auto max-w-xl px-5 py-16 text-center">
        <h1 className="font-heading text-4xl font-black uppercase text-green-950">
          Signup details missing
        </h1>
        <p className="mt-3 text-stone-600">
          Start signup again to receive a verification code.
        </p>
        <Link
          className="mt-6 inline-flex rounded-lg bg-lime-400 px-5 py-3 font-bold text-green-950"
          to="/signup"
        >
          Back to signup
        </Link>
      </main>
    );
  }

  const verifyError =
    verifyOtp.error instanceof Error ? verifyOtp.error.message : "";
  const resendError =
    resendOtp.error instanceof Error ? resendOtp.error.message : "";

  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-5xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-800">
          One last step
        </p>
        <h1 className="font-heading mt-3 text-5xl font-black uppercase leading-none text-green-950 sm:text-6xl">
          Verify your email.
        </h1>
        <p className="mt-5 leading-7 text-stone-600">
          Enter the six-digit code sent to your email to finish creating your
          account.
        </p>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-green-950">
            Verification code
            <input
              autoComplete="one-time-code"
              className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-4 text-center text-2xl tracking-[0.35em] outline-none focus:border-green-800"
              inputMode="numeric"
              maxLength={6}
              minLength={6}
              onChange={(event) => setOtp(event.target.value)}
              pattern="[0-9]{6}"
              required
              value={otp}
            />
          </label>

          {verifyError && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">
              {verifyError}
            </p>
          )}

          <button
            className="mt-5 w-full rounded-lg bg-lime-400 px-4 py-3 font-bold text-green-950 disabled:opacity-60"
            disabled={verifyOtp.isPending}
            type="submit"
          >
            {verifyOtp.isPending ? "Verifying…" : "Verify email"}
          </button>
        </form>

        <div className="mt-6 border-t border-stone-200 pt-5">
          <p className="text-sm text-stone-600">Didn’t receive a code?</p>
          {resendError && (
            <p className="mt-3 text-sm text-red-800" role="alert">
              {resendError}
            </p>
          )}
          {resendOtp.isSuccess && (
            <p className="mt-3 text-sm font-medium text-green-800" role="status">
              A new code has been sent.
            </p>
          )}
          <button
            className="mt-3 rounded-lg border border-green-950 px-4 py-2 text-sm font-bold text-green-950 disabled:opacity-60"
            disabled={resendOtp.isPending}
            onClick={() => resendOtp.mutate({ username })}
            type="button"
          >
            {resendOtp.isPending ? "Sending…" : "Resend code"}
          </button>
        </div>
      </section>
    </main>
  );
}
