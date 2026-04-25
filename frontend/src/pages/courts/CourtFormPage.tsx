import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";

import {
  getCourtImageUrl,
  useCourt,
  useCreateCourt,
  useUpdateCourt,
  type Court,
} from "@/features/courts/hooks";

const inputClass =
  "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-green-950 outline-none focus:border-green-700";

export default function CourtFormPage() {
  const { id } = useParams();

  if (!id) return <CourtForm />;

  return <EditCourtLoader id={Number(id)} />;
}

function EditCourtLoader({ id }: { id: number }) {
  const { data: court, isPending, error } = useCourt(id);

  if (isPending) {
    return <main className="mx-auto max-w-2xl px-5 py-12 text-stone-600">Loading court…</main>;
  }

  if (error) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-12 text-red-800">
        {error instanceof Error ? error.message : "Could not load court."}
      </main>
    );
  }

  return <CourtForm court={court} />;
}

function CourtForm({ court }: { court?: Court }) {
  const navigate = useNavigate();
  const createCourt = useCreateCourt();
  const updateCourt = useUpdateCourt(court?.id ?? 0);

  const [name, setName] = useState(court?.name ?? "");
  const [phoneNumber, setPhoneNumber] = useState(court?.phone_number ?? "");
  const [address, setAddress] = useState(court?.address ?? "");
  const [rate, setRate] = useState(court?.rate ?? "");
  const [book, setBook] = useState(court?.book ?? false);
  const [image, setImage] = useState<File | null>(null);

  const isEdit = Boolean(court);
  const isPending = isEdit ? updateCourt.isPending : createCourt.isPending;
  const mutationError = isEdit ? updateCourt.error : createCourt.error;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = { name, phone_number: phoneNumber, address, rate, book, image };

    if (court) {
      await updateCourt.mutateAsync(input);
    } else {
      await createCourt.mutateAsync(input);
    }
    navigate("/courts/mine");
  };

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-8">
      <Link className="text-sm font-semibold text-green-800" to="/courts/mine">
        ← Back to my courts
      </Link>
      <h1 className="font-heading mt-3 text-4xl font-black uppercase text-green-950">
        {isEdit ? "Edit court" : "Add a court"}
      </h1>

      <form className="mt-8 space-y-5 rounded-2xl border border-stone-200 bg-white p-6" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold">
          Name
          <input className={inputClass} maxLength={50} onChange={(e) => setName(e.target.value)} required value={name} />
        </label>

        <label className="block text-sm font-semibold">
          Phone number
          <input className={inputClass} maxLength={15} onChange={(e) => setPhoneNumber(e.target.value)} required value={phoneNumber} />
        </label>

        <label className="block text-sm font-semibold">
          Address
          <input className={inputClass} maxLength={100} onChange={(e) => setAddress(e.target.value)} required value={address} />
        </label>

        <label className="block text-sm font-semibold">
          Rate per hour (Rs.)
          <input
            className={inputClass}
            min={0}
            onChange={(e) => setRate(e.target.value)}
            required
            step="0.01"
            type="number"
            value={rate}
          />
        </label>

        <label className="flex items-center gap-2 text-sm font-semibold">
          <input checked={book} onChange={(e) => setBook(e.target.checked)} type="checkbox" />
          Currently booked
        </label>

        <div className="text-sm font-semibold">
          Photo
          {court?.image && !image && (
            <img alt={court.name} className="mt-2 aspect-[16/10] w-full rounded-lg object-cover" src={getCourtImageUrl(court.image)} />
          )}
          <input
            accept="image/jpeg,image/png,image/webp"
            className="mt-2 block w-full text-sm"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            type="file"
          />
          <p className="mt-1 text-xs font-normal text-stone-500">JPEG, PNG or WebP, up to 5MB.</p>
        </div>

        {mutationError && (
          <p className="text-sm font-semibold text-red-800" role="alert">
            {mutationError instanceof Error ? mutationError.message : "Could not save court."}
          </p>
        )}

        <button
          className="w-full rounded-lg bg-green-950 px-4 py-3 font-bold text-white disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Saving…" : isEdit ? "Save changes" : "Create court"}
        </button>
      </form>
    </main>
  );
}
