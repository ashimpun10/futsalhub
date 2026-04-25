import { Link, NavLink } from "react-router";

import { useLogout, useMe } from "@/features/auth/hooks";

export default function Header() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();

  return (
    <header className="border-b border-green-900 bg-green-950 text-stone-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link className="font-heading text-2xl font-black uppercase tracking-wide" to="/">
          Futsal<span className="text-lime-300">Hub</span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-5">
          <NavLink className="text-sm font-semibold text-green-100" to="/courts">
            Courts
          </NavLink>

          {user ? (
            <>
              <NavLink
                className="hidden text-sm font-semibold text-green-100 sm:inline"
                to="/courts/mine"
              >
                My courts
              </NavLink>
              <NavLink
                className="hidden text-sm font-semibold text-green-100 sm:inline"
                to="/dashboard"
              >
                Account
              </NavLink>
              <button
                className="rounded-lg border border-green-700 px-3 py-2 text-sm font-bold disabled:opacity-60"
                disabled={logout.isPending}
                onClick={() => logout.mutate()}
                type="button"
              >
                {logout.isPending ? "Logging out…" : "Log out"}
              </button>
            </>
          ) : (
            <>
              {isPending ? (
                <span className="text-sm text-green-200">Checking session…</span>
              ) : (
                <>
                  <NavLink className="text-sm font-semibold text-green-100" to="/login">
                    Log in
                  </NavLink>
                  <Link
                    className="rounded-lg bg-lime-400 px-3 py-2 text-sm font-bold text-green-950"
                    to="/signup"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </>
          )}
        </nav>
      </div>

      {logout.error && (
        <p className="mx-auto max-w-6xl px-5 pb-3 text-sm text-red-200 sm:px-8" role="alert">
          {logout.error instanceof Error ? logout.error.message : "Could not log out."}
        </p>
      )}
    </header>
  );
}
