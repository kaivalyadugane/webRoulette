export default function SpinPage({ searchParams }) {
  const genre = searchParams?.genre || "Any";

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-emerald-400">
          Spinning...
        </h1>
        <p className="text-2xl text-neutral-300">
          Finding a perfect article about{" "}
          <span className="font-bold text-white capitalize">{genre}</span>!
        </p>
        
        <div className="w-32 h-32 mx-auto border-8 border-neutral-800 border-t-emerald-500 rounded-full animate-spin"></div>
        
        <p className="text-neutral-500 animate-pulse">
          Please wait while we consult Wikipedia...
        </p>
      </div>
    </main>
  );
}
