import Link from "next/link";

export default function RecordPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Record Your Thoughts</h1>
          <p className="text-neutral-400">What did you learn from the article?</p>
        </header>

        <div className="aspect-video w-full bg-neutral-900 rounded-3xl border border-neutral-800 flex items-center justify-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <span className="text-9xl">🎥</span>
          </div>
          <p className="text-neutral-500 z-10 font-medium">Camera Feed Placeholder</p>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
            <button className="w-16 h-16 bg-red-500 rounded-full border-4 border-white shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:scale-105 transition-transform flex items-center justify-center group">
              <div className="w-6 h-6 bg-white rounded-sm group-hover:scale-90 transition-transform"></div>
            </button>
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <Link href="/" className="text-neutral-400 hover:text-white transition-colors underline underline-offset-4">
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
