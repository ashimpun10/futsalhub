import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { useLogin } from "@/features/auth/hooks";

export default function LoginPage() {
  const login = useLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [inputError, setInputError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInputError("");

    if (!username.trim()) {
      setInputError("Username is required.");
      return;
    }

    if (new TextEncoder().encode(password).length > 72) {
      setInputError("Password must be at most 72 bytes.");
      return;
    }

    login.mutate({ username: username.trim(), password });
  }

  const errorMessage =
    inputError || (login.error instanceof Error ? login.error.message : "");

  return (
    <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-800">
          Welcome back
        </p>
        <h1 className="font-heading mt-3 text-5xl font-black uppercase leading-none text-green-950 sm:text-6xl">
          Back on the pitch.
        </h1>
        <p className="mt-5 max-w-lg leading-7 text-stone-600">
          Log in to continue to FutsalHub.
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
            onChange={(event) => setUsername(event.target.value)}
            required
            value={username}
          />
        </label>

        <label className="mb-5 block text-sm font-semibold text-green-950">
          Password
          <input
            autoComplete="current-password"
            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-3 text-base outline-none focus:border-green-800"
            maxLength={72}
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
          disabled={login.isPending}
          type="submit"
        >
          {login.isPending ? "Logging in…" : "Log in"}
        </button>

        <p className="mt-5 text-center text-sm text-stone-600">
          New to FutsalHub?{" "}
          <Link className="font-bold text-green-900 underline" to="/signup">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}
