import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 py-16 sm:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-800">
        404 · Out of bounds
      </p>
      <h1 className="font-heading mt-3 text-5xl font-black uppercase text-green-950 sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-lg leading-7 text-stone-600">
        That page isn’t part of the pitch. Head back to the courts.
      </p>
      <Link
        className="mt-7 rounded-lg bg-lime-400 px-5 py-3 font-bold text-green-950"
        to="/"
      >
        Browse courts
      </Link>
    </main>
  );
}
