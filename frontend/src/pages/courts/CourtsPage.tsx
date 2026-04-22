import { useCourts } from "@/features/courts/hooks";
import { API_URL } from "@/lib/api";

function getCourtImageUrl(image: string): string {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

export default function CourtsPage() {
  const { data: courts, isPending, error, refetch, isRefetching } = useCourts();

  return (
    <main>
      <section className="bg-green-950 px-5 py-14 text-stone-50 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
            Find your next match
          </p>
          <h1 className="font-heading max-w-3xl text-5xl font-black uppercase leading-[0.95] sm:text-7xl">
            Futsal starts with the right court.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-green-100 sm:text-lg">
            Browse top-rated courts and compare hourly rates, locations, and
            contact details.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-800">
              The courts
            </p>
            <h2 className="font-heading mt-1 text-3xl font-black uppercase text-green-950 sm:text-4xl">
              Top rated
            </h2>
          </div>
          {courts && (
            <p className="text-sm text-stone-600">
              {courts.length} {courts.length === 1 ? "court" : "courts"}
            </p>
          )}
        </div>

        {isPending && (
          <p className="rounded-xl border border-stone-200 bg-white p-6 text-stone-700">
            Loading courts…
          </p>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-white p-6">
            <p className="font-semibold text-red-800">
              {error instanceof Error
                ? error.message
                : "Could not load courts."}
            </p>
            <button
              className="mt-4 rounded-lg bg-green-950 px-4 py-2 font-semibold text-white disabled:opacity-60"
              disabled={isRefetching}
              onClick={() => void refetch()}
              type="button"
            >
              {isRefetching ? "Trying again…" : "Try again"}
            </button>
          </div>
        )}

        {!isPending && !error && courts?.length === 0 && (
          <p className="rounded-xl border border-stone-200 bg-white p-6 text-stone-700">
            No top-rated courts are available right now.
          </p>
        )}

        {!isPending && !error && courts && courts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courts.map((court) => (
              <article
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
                key={court.id}
              >
                {court.image ? (
                  <img
                    alt={court.name}
                    className="aspect-[16/10] w-full object-cover"
                    src={getCourtImageUrl(court.image)}
                  />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-green-900 text-sm font-semibold uppercase tracking-widest text-green-100">
                    Court photo unavailable
                  </div>
                )}

                <div className="p-5">
                  <p className="font-heading text-3xl font-black text-green-950">
                    Rs. {Number(court.rate).toLocaleString()}
                    <span className="ml-1 text-sm font-semibold text-stone-500">
                      / hour
                    </span>
                  </p>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="font-heading text-2xl font-bold uppercase text-green-950">
                      {court.name}
                    </h3>
                    {court.rating !== null && (
                      <span className="shrink-0 rounded-full bg-lime-300 px-3 py-1 text-sm font-bold text-green-950">
                        {Number(court.rating).toFixed(1)} ★
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {court.address}
                  </p>
                  <a
                    className="mt-4 inline-flex rounded-lg border border-green-950 px-4 py-2 text-sm font-bold text-green-950"
                    href={`tel:${court.phone_number}`}
                  >
                    Call {court.phone_number}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
