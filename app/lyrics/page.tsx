"use client";

import Link from "next/link";
import { useState } from "react";

export default function LyricsPage() {
  const [lyrics, setLyrics] = useState("");

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-10 inline-block text-sm text-gray-400 hover:text-white"
        >
          ← Back
        </Link>

        <div className="mb-12">
          <p className="mb-4 text-sm tracking-[0.4em] text-gray-500">
            LYRICS
          </p>

          <h1 className="text-5xl font-bold tracking-tight">
            Start with lyrics
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-gray-400">
            Write your idea and turn it into a song.
          </p>
        </div>

        <div className="rounded-3xl border border-gray-800 p-8">
          <label className="mb-4 block text-lg font-semibold">
            Your lyrics
          </label>

          <textarea
            value={lyrics}
            onChange={(e) => setLyrics(e.target.value)}
            placeholder="Write your lyrics here..."
            className="min-h-[300px] w-full resize-none rounded-2xl border border-gray-700 bg-transparent p-5 text-white outline-none placeholder:text-gray-600 focus:border-gray-400"
          />

          <Link
            href="/develop"
            className="mt-6 block w-full rounded-2xl bg-white px-6 py-4 text-center font-semibold text-black transition hover:bg-gray-200"
          >
            Continue →
          </Link>
        </div>
      </div>
    </main>
  );
}