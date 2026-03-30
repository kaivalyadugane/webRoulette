import Link from "next/link";
import { GENRES } from "@/lib/genres";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            WikiRoulette
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-medium">
            Discover the world, one random article at a time.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GENRES.map((genre) => (
            <Link
              key={genre}
              href={`/spin?genre=${genre.toLowerCase()}`}
              className="bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 hover:bg-neutral-800 transition-all duration-300 rounded-2xl p-6 text-center group flex flex-col items-center justify-center gap-3 shadow-lg hover:shadow-emerald-500/10"
            >
              <span className="text-lg font-semibold text-neutral-200 group-hover:text-emerald-400 transition-colors">
                {genre}
              </span>
            </Link>
          ))}
        </section>

        <div className="flex justify-center pt-8">
          <Link
            href="/spin"
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
          >
            I&apos;m Feeling Lucky
          </Link>
        </div>
      </div>
    </main>
  );
}
