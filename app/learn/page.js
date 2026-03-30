import Link from "next/link";

export default function LearnPage({ searchParams }) {
  const articleId = searchParams?.id || "Random Article";

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 p-8 md:p-16 flex justify-center">
      <article className="max-w-3xl w-full space-y-8">
        <header className="space-y-4 border-b border-neutral-200 pb-8">
          <Link href="/" className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 transition-colors">
            &larr; Back to WikiRoulette
          </Link>
          <h1 className="text-4xl md:text-5xl font-black font-serif">
            {articleId}
          </h1>
        </header>
        
        <div className="prose prose-lg prose-neutral max-w-none text-neutral-700 font-serif leading-relaxed">
          <p>This is where the Wikipedia article content will be rendered.</p>
          <p>
            Loading real content from the Wikipedia API would happen here. For now, 
            this is just a placeholder representing the reading experience.
          </p>
        </div>

        <div className="pt-8 border-t border-neutral-200 flex justify-end">
          <Link 
            href="/record"
            className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-xl shadow-lg transition-transform hover:-translate-y-1"
          >
            I&apos;ve read it, let&apos;s record! &rarr;
          </Link>
        </div>
      </article>
    </main>
  );
}
