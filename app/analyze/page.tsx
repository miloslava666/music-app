
"use client";

import Link from "next/link";
import { useState } from "react";

function frequencyToNote(frequency: number) {
  const notes = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];

  const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const noteName = notes[(midi + 1200) % 12];
  const octave = Math.floor(midi / 12) - 1;

  return `${noteName}${octave}`;
}

function getSoundCategory(frequency: number) {
  if (frequency < 165) {
    return "Low sound";
  }

  if (frequency < 260) {
    return "Medium sound";
  }

  return "Higher sound";
}

export default function AnalyzePage() {
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const [note, setNote] = useState("");
  const [frequency, setFrequency] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setSelectedFile(file);
    setFileName(file.name);
    setFileSize(
      `${(file.size / 1024 / 1024).toFixed(2)} MB`
    );
    setAudioUrl(URL.createObjectURL(file));

    setNote("");
    setFrequency(null);
    setCategory("");
    setError("");
  }

  async function analyzeMelody() {
    if (!selectedFile) {
      return;
    }

    setAnalyzing(true);
    setError("");
    setNote("");
    setFrequency(null);
    setCategory("");

    let audioContext: AudioContext | null = null;

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();

      const AudioContextClass =
        window.AudioContext ||
        (
          window as typeof window & {
            webkitAudioContext?: typeof AudioContext;
          }
        ).webkitAudioContext;

      if (!AudioContextClass) {
        throw new Error(
          "Your browser does not support audio analysis."
        );
      }

      audioContext = new AudioContextClass();

      const audioBuffer =
        await audioContext.decodeAudioData(arrayBuffer);

      const channelData = audioBuffer.getChannelData(0);
      const sampleRate = audioBuffer.sampleRate;

      const start = Math.floor(sampleRate * 1);

      const duration = Math.min(
        Math.floor(sampleRate * 3),
        channelData.length - start
      );

      if (duration <= 0) {
        throw new Error("The recording is too short.");
      }

      const samples = channelData.slice(
        start,
        start + duration
      );

      const minFrequency = 80;
      const maxFrequency = 1000;

      const minLag = Math.floor(
        sampleRate / maxFrequency
      );

      const maxLag = Math.min(
        Math.floor(sampleRate / minFrequency),
        samples.length - 1
      );

      let bestLag = 0;
      let bestCorrelation = -Infinity;

      for (let lag = minLag; lag <= maxLag; lag++) {
        let correlation = 0;

        for (
          let i = 0;
          i < samples.length - lag;
          i++
        ) {
          correlation += samples[i] * samples[i + lag];
        }

        if (correlation > bestCorrelation) {
          bestCorrelation = correlation;
          bestLag = lag;
        }
      }

      if (!bestLag) {
        throw new Error(
          "No clear pitch was detected."
        );
      }

      const detectedFrequency = sampleRate / bestLag;
      const detectedNote =
        frequencyToNote(detectedFrequency);

      const detectedCategory =
        getSoundCategory(detectedFrequency);

      setFrequency(detectedFrequency);
      setNote(detectedNote);
      setCategory(detectedCategory);
    } catch (analysisError) {
      console.error(analysisError);

      setError(
        "The audio could not be analyzed. Try an MP3, WAV or M4A file."
      );
    } finally {
      if (audioContext) {
        await audioContext.close();
      }

      setAnalyzing(false);
    }
  }

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-10 inline-block text-sm text-gray-400 transition hover:text-white"
        >
          ← Back
        </Link>

        <div className="mb-12">
          <p className="mb-4 text-sm tracking-[0.4em] text-gray-500">
            ANALYZE
          </p>

          <h1 className="text-5xl font-bold tracking-tight">
            Analyze your melody
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-gray-400">
            Discover the estimated note and frequency of your
            recording.
          </p>
        </div>

        <div className="rounded-3xl border border-gray-800 p-8">
          <div className="mb-8 text-5xl">🎤</div>

          <h2 className="mb-3 text-2xl font-semibold">
            Upload your melody
          </h2>

          <p className="mb-8 text-gray-400">
            Choose an audio file from your computer.
          </p>

          <label className="block cursor-pointer rounded-2xl border border-gray-700 px-6 py-5 text-center transition hover:border-gray-400">
            <span className="text-lg">
              Choose audio file
            </span>

            <input
              type="file"
              accept="audio/*,.mov,.m4a,.mp3,.wav"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {fileName && (
            <div className="mt-6 rounded-2xl border border-gray-800 p-5">
              <p className="text-sm text-gray-500">
                Selected file
              </p>

              <p className="mt-2 break-all text-lg font-medium">
                {fileName}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {fileSize}
              </p>

              <audio
                controls
                src={audioUrl}
                className="mt-5 w-full"
              />

              <button
                type="button"
                onClick={analyzeMelody}
                disabled={analyzing}
                className="mt-6 w-full rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {analyzing
                  ? "Analyzing..."
                  : "Analyze melody →"}
              </button>
            </div>
          )}

          {note && frequency !== null && (
            <div className="mt-8">
              <p className="mb-5 text-sm tracking-[0.3em] text-gray-500">
                ANALYSIS RESULT
              </p>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-gray-800 p-6">
                  <p className="text-sm text-gray-500">
                    Estimated note
                  </p>

                  <p className="mt-3 text-4xl font-bold">
                    {note}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-800 p-6">
                  <p className="text-sm text-gray-500">
                    Frequency
                  </p>

                  <p className="mt-3 text-4xl font-bold">
                    {frequency.toFixed(1)}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Hz
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-800 p-6">
                  <p className="text-sm text-gray-500">
                    Sound category
                  </p>

                  <p className="mt-3 text-2xl font-bold">
                    {category}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-gray-800 p-6">
                <h3 className="text-xl font-semibold">
                  Your result
                </h3>

                <p className="mt-3 text-gray-400">
                  Your recording has an estimated pitch of{" "}
                  <span className="font-semibold text-white">
                    {note}
                  </span>{" "}
                  at{" "}
                  <span className="font-semibold text-white">
                    {frequency.toFixed(1)} Hz
                  </span>
                  .
                </p>

                <p className="mt-3 text-sm text-gray-500">
                  This is an estimated result from the recording,
                  not a complete vocal-range analysis.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-2xl border border-red-900 p-6">
              <p className="text-sm tracking-[0.2em] text-red-400">
                ANALYSIS ERROR
              </p>

              <p className="mt-3 text-lg text-red-300">
                {error}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}