import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { useSignup } from "@/features/auth/hooks";

export default function SignupPage() {
  const signup = useSignup();
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inputError, setInputError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInputError("");

    const normalizedUsername = username.trim();
    if (normalizedUsername.length < 3 || normalizedUsername.length > 50) {
      setInputError("Username must be between 3 and 50 characters.");
      return;
    }

    if (new TextEncoder().encode(password).length > 72) {
      setInputError("Password must be at most 72 bytes.");
      return;
    }

    signup.mutate({
      username: normalizedUsername,
      fullname: fullname.trim() || undefined,
      email: email.trim(),
      password,
    });
  }

  const errorMessage =
    inputError ||
    (signup.error instanceof Error ? signup.error.message : "");

  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-800">
          Join the game
        </p>
        <h1 className="font-heading mt-3 text-5xl font-black uppercase leading-none text-green-950 sm:text-6xl">
          Create your account.
        </h1>
        <p className="mt-5 max-w-lg leading-7 text-stone-600">
          Sign up to get started. We’ll send a six-digit verification code to
          your email.
        </p>
      </section>

      <form
        className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
        onSubmit={handleSubmit}
      >
        <label className="mb-4 block text-sm font-semibold text-green-950">
          Username
          <input
            autoComplete="username"
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-base outline-none focus:border-green-800"
            maxLength={50}
            minLength={3}
            onChange={(event) => setUsername(event.target.value)}
            required
            value={username}
          />
        </label>

        <label className="mb-4 block text-sm font-semibold text-green-950">
          Full name <span className="font-normal text-stone-500">(optional)</span>
          <input
            autoComplete="name"
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-base outline-none focus:border-green-800"
            maxLength={100}
            onChange={(event) => setFullname(event.target.value)}
            value={fullname}
          />
        </label>

        <label className="mb-4 block text-sm font-semibold text-green-950">
          Email
          <input
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-base outline-none focus:border-green-800"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>

        <label className="mb-5 block text-sm font-semibold text-green-950">
          Password
          <input
            autoComplete="new-password"
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-base outline-none focus:border-green-800"
            maxLength={72}
            minLength={8}
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </label>

        {errorMessage && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
            {errorMessage}
          </p>
        )}

        <button
          className="w-full rounded-lg bg-lime-400 px-4 py-3 font-bold text-green-950 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={signup.isPending}
          type="submit"
        >
          {signup.isPending ? "Creating account…" : "Create account"}
        </button>

        <p className="mt-5 text-center text-sm text-stone-600">
          Already registered?{" "}
          <Link className="font-bold text-green-900 underline" to="/login">
            Log in
          </Link>
        </p>
      </form>
    </main>
  );
}
