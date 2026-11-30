export default function Home() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 text-center">
          <p className="mb-6 text-sm tracking-[0.5em] text-gray-400">
            MUSIC APP
          </p>

          <h1 className="mx-auto max-w-4xl text-6xl font-bold tracking-tight md:text-8xl">
            Turn your idea
            <br />
            into a song.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-400 md:text-xl">
            Create, analyze and develop your music with an AI-powered
            songwriting coach.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-5 md:flex-row">
            <a
              href="/analyze"
              className="rounded-full bg-white px-10 py-5 text-lg font-medium text-black transition hover:bg-gray-200"
            >
              🎤 Analyze my melody
            </a>

            <a
              href="/lyrics"
              className="rounded-full border border-gray-700 px-10 py-5 text-lg font-medium text-white transition hover:border-gray-400"
            >
              ✍️ Start with lyrics
            </a>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <a
            href="/analyze"
            className="block rounded-3xl border border-gray-800 p-8 transition hover:border-gray-400"
          >
            <div className="mb-6 text-3xl">🎵</div>

            <h2 className="mb-3 text-2xl font-semibold">
              Analyze
            </h2>

            <p className="text-gray-400">
              Discover your melody, key and vocal range.
            </p>
          </a>

          <a
            href="/develop"
            className="block cursor-pointer rounded-3xl border border-gray-800 p-8 transition hover:border-gray-400"
          >
            <div className="mb-6 text-3xl">🎹</div>

            <h2 className="mb-3 text-2xl font-semibold">
              Develop
            </h2>

            <p className="text-gray-400">
              Explore chords and ideas that fit your song.
            </p>
          </a>

          <div className="rounded-3xl border border-gray-800 p-8">
            <div className="mb-6 text-3xl">✨</div>

            <h2 className="mb-3 text-2xl font-semibold">
              Finish
            </h2>

            <p className="text-gray-400">
              Get guidance to turn your idea into a finished song.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}