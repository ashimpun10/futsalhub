import { Navigate, Outlet, useLocation } from "react-router";

import { useMe } from "@/features/auth/hooks";

export default function ProtectedRoute() {
  const { data: user, isPending, error } = useMe();
  const location = useLocation();

  if (isPending) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-12 text-stone-600">
        Checking your session…
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-12 text-red-800">
        {error instanceof Error ? error.message : "Could not check your session."}
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
