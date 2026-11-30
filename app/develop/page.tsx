"use client";

import Link from "next/link";
import { useState } from "react";

const progressions = [
  ["C", "G", "Am", "F"],
  ["Am", "F", "C", "G"],
  ["C", "Am", "F", "G"],
  ["Dm", "Am", "F", "G"],
];

export default function DevelopPage() {
  const [songKey, setSongKey] = useState("C major");
  const [tempo, setTempo] = useState(100);
  const [progressionIndex, setProgressionIndex] = useState(0);

  const progression = progressions[progressionIndex];

  function tryAnotherProgression() {
    setProgressionIndex((current) => (current + 1) % progressions.length);
  }

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-10 inline-block text-sm text-gray-400 hover:text-white"
        >
          ← Back
        </Link>

        <div className="mb-12">
          <p className="mb-4 text-sm tracking-[0.4em] text-gray-500">
            DEVELOP
          </p>

          <h1 className="text-5xl font-bold tracking-tight">
            Develop your song
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-gray-400">
            Explore chords, key and tempo to build your song.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-800 p-8">
            <h2 className="mb-6 text-2xl font-semibold">
              Song settings
            </h2>

            <label className="mb-3 block text-sm text-gray-400">
              Key
            </label>

            <select
              value={songKey}
              onChange={(e) => setSongKey(e.target.value)}
              className="mb-6 w-full rounded-2xl border border-gray-700 bg-black px-5 py-4 text-white outline-none focus:border-gray-400"
            >
              <option>C major</option>
              <option>D major</option>
              <option>E major</option>
              <option>F major</option>
              <option>G major</option>
              <option>A major</option>
              <option>B major</option>
              <option>A minor</option>
              <option>B minor</option>
              <option>C minor</option>
              <option>D minor</option>
              <option>E minor</option>
            </select>

            <label className="mb-3 block text-sm text-gray-400">
              Tempo
            </label>

            <div className="flex items-center gap-4">
              <input
                type="range"
                min="60"
                max="160"
                value={tempo}
                onChange={(e) => setTempo(Number(e.target.value))}
                className="w-full"
              />

              <span className="w-16 rounded-xl border border-gray-700 px-3 py-2 text-center">
                {tempo}
              </span>
            </div>

            <p className="mt-3 text-sm text-gray-500">
              BPM
            </p>
          </div>

          <div className="rounded-3xl border border-gray-800 p-8">
            <p className="mb-3 text-sm tracking-[0.3em] text-gray-500">
              YOUR SONG
            </p>

            <h2 className="text-2xl font-semibold">
              {songKey}
            </h2>

            <p className="mt-2 text-gray-400">
              {tempo} BPM
            </p>

            <div className="mt-8">
              <p className="mb-4 text-sm text-gray-400">
                Chord progression
              </p>

              <div className="grid grid-cols-4 gap-3">
                {progression.map((chord, index) => (
                  <div
                    key={`${chord}-${index}`}
                    className="rounded-2xl border border-gray-700 p-4 text-center text-xl font-semibold"
                  >
                    {chord}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={tryAnotherProgression}
              className="mt-8 w-full rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:bg-gray-200"
            >
              Try another progression
            </button>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-gray-800 p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold">
                Build your idea
              </h2>

              <p className="mt-2 text-gray-400">
                Change the key, tempo and chords until they fit your song.
              </p>
            </div>

            <Link
              href="/lyrics"
              className="rounded-2xl border border-gray-700 px-6 py-4 text-center font-medium transition hover:border-gray-400"
            >
              Edit lyrics →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}