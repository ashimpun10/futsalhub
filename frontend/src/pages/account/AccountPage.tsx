import { useMe } from "@/features/auth/hooks";

export default function AccountPage() {
  const { data: user, isPending, error } = useMe();

  if (isPending) {
    return <p className="mx-auto max-w-4xl px-5 py-12 text-stone-600">Loading account…</p>;
  }

  if (error || !user) {
    return (
      <p className="mx-auto max-w-4xl px-5 py-12 text-red-800">
        {error instanceof Error ? error.message : "Your account is unavailable."}
      </p>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-800">
        Account
      </p>
      <h1 className="font-heading mt-2 text-5xl font-black uppercase text-green-950">
        {user.name || user.username}
      </h1>
      <dl className="mt-8 grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Username
          </dt>
          <dd className="mt-1 font-semibold text-green-950">{user.username}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Email
          </dt>
          <dd className="mt-1 font-semibold text-green-950">{user.email}</dd>
        </div>
      </dl>
    </main>
  );
}
