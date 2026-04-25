import { Link } from "react-router";

import { useMe } from "@/features/auth/hooks";
import { getCourtImageUrl, useAllCourts, useDeleteCourt } from "@/features/courts/hooks";

export default function MyCourtsPage() {
  const { data: user } = useMe();
  const { data: courts, isPending, error } = useAllCourts();
  const deleteCourt = useDeleteCourt();

  const myCourts = courts?.filter((court) => court.user_id === user?.id) ?? [];

  const handleDelete = (id: number, name: string) => {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      deleteCourt.mutate(id);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-800">Your listings</p>
          <h1 className="font-heading mt-1 text-4xl font-black uppercase text-green-950">My courts</h1>
        </div>
        <Link className="rounded-lg bg-lime-400 px-4 py-2 text-sm font-bold text-green-950" to="/courts/new">
          Add court
        </Link>
      </div>

      {isPending && <p className="text-stone-600">Loading courts…</p>}

      {error && (
        <p className="rounded-xl border border-red-200 bg-white p-6 font-semibold text-red-800">
          {error instanceof Error ? error.message : "Could not load courts."}
        </p>
      )}

      {deleteCourt.error && (
        <p className="mb-5 font-semibold text-red-800" role="alert">
          {deleteCourt.error instanceof Error ? deleteCourt.error.message : "Could not delete court."}
        </p>
      )}

      {!isPending && !error && myCourts.length === 0 && (
        <p className="rounded-xl border border-stone-200 bg-white p-6 text-stone-700">
          You haven't added any courts yet.
        </p>
      )}

      {myCourts.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {myCourts.map((court) => (
            <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white" key={court.id}>
              {court.image ? (
                <img alt={court.name} className="aspect-[16/10] w-full object-cover" src={getCourtImageUrl(court.image)} />
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-green-900 text-sm font-semibold uppercase tracking-widest text-green-100">
                  No photo
                </div>
              )}
              <div className="p-5">
                <h2 className="font-heading text-2xl font-bold uppercase text-green-950">{court.name}</h2>
                <p className="mt-1 text-sm text-stone-600">{court.address}</p>
                <p className="mt-2 font-bold text-green-950">Rs. {Number(court.rate).toLocaleString()} / hour</p>
                <div className="mt-4 flex gap-3">
                  <Link
                    className="rounded-lg border border-green-950 px-4 py-2 text-sm font-bold text-green-950"
                    to={`/courts/${court.id}/edit`}
                  >
                    Edit
                  </Link>
                  <button
                    className="rounded-lg border border-red-300 px-4 py-2 text-sm font-bold text-red-800 disabled:opacity-60"
                    disabled={deleteCourt.isPending}
                    onClick={() => handleDelete(court.id, court.name)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
