/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { BookOpen, Check, Copy, Download, FileAudio, FileText, Film, Headphones } from 'lucide-react';
import manuscriptRaw from '../manuscript.txt?raw';
import part1Raw from '../YouTube/Audiobooks/parts/The Haters Joke Audiobook-part 1.txt?raw';
import part2Raw from '../YouTube/Audiobooks/parts/The Haters Joke Audiobook-part 2.txt?raw';
import part3Raw from '../YouTube/Audiobooks/parts/The Haters Joke Audiobook-part 3.txt?raw';
import part4Raw from '../YouTube/Audiobooks/parts/The Haters Joke Audiobook-part 4.txt?raw';
import metadataRaw from '../YouTube/YouTube metadata.txt?raw';
import workflowRaw from '../.github/workflows/audiobook-video-text-overlay.yml?raw';

type TabKey = 'overview' | 'manuscript' | 'audiobooks' | 'youtube' | 'workflow';

interface PartEntry {
  part: number;
  title: string;
  image: string;
  script: string;
  chapters: string[];
}

const PART_ENTRIES: PartEntry[] = [
  {
    part: 1,
    title: 'The Haters Joke Audiobook-part 1',
    image: '/src/assets/images/audiobook_part_1_1797477525903.jpg',
    script: part1Raw,
    chapters: [
      'Part I: The Accidental Anti-Guru',
      'Chapter 1: The Wrong Guy Gets Famous',
      'Chapter 2: The Lamborghini vs. The Taco',
      'Chapter 3: The One Pack Convention (Part 1)',
    ],
  },
  {
    part: 2,
    title: 'The Haters Joke Audiobook-part 2',
    image: '/src/assets/images/audiobook_part_2_1797477526699.jpg',
    script: part2Raw,
    chapters: [
      'Chapter 3: The One Pack Convention (Part 2)',
      'Part II: The Business of Doing Nothing',
      'Chapter 4: The Agency That Wanted to Bottle a Nap',
      'Chapter 5: Steve the Sock Goes International',
      "Chapter 6: Chad Brighter's Midnight Epiphany",
      'Part III: The Haters Strike Back',
      'Chapter 7: The League of Hustle Bros',
      'Chapter 8: The Synergy Summit in Las Vegas (Part 1)',
    ],
  },
  {
    part: 3,
    title: 'The Haters Joke Audiobook-part 3',
    image: '/src/assets/images/audiobook_part_3_1797477527468.jpg',
    script: part3Raw,
    chapters: [
      'Chapter 8: The Synergy Summit in Las Vegas (Part 2)',
      'Chapter 9: The Viral Meltdown',
      'Part IV: The Great Unplugging',
      'Chapter 10: The Apartment 4B Siege',
      'Chapter 11: The Podcast of Apologies',
      'Chapter 12: The Taco Truck Road Trip',
      'Part V: The Punchline of Rest',
      'Chapter 13: The Anti-Course Showdown (Part 1)',
    ],
  },
  {
    part: 4,
    title: 'The Haters Joke Audiobook-part 4',
    image: '/src/assets/images/audiobook_part_4_1797477527290.jpg',
    script: part4Raw,
    chapters: [
      'Chapter 13: The Anti-Course Showdown (Part 2)',
      'Chapter 14: The Return of Steve',
      'Chapter 15: Cereal for Dinner',
      'Part VI: The Unhurried Encore',
      'Chapter 16: The Slowest Book Tour in Publishing History',
      "Chapter 17: Bryce's Banana Redemption",
      'Chapter 18: The Anniversary Lazy Gala',
      'Chapter 19: Epilogue — The Secret Manual Nobody Wrote',
    ],
  },
];

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [selectedChapter, setSelectedChapter] = useState<number>(0);
  const [selectedPart, setSelectedPart] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const totalWords = useMemo(() => countWords(manuscriptRaw), []);
  const chapters = useMemo(() => {
    const blocks = manuscriptRaw.split(/\n---\n/);
    const sections = blocks.slice(1).join('\n\n').split(/(?=Chapter \d+:)/);
    return sections.filter((s) => s.trim().startsWith('Chapter '));
  }, []);

  const currentPart = PART_ENTRIES.find((p) => p.part === selectedPart) ?? PART_ENTRIES[0];

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in some embedded contexts
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#1D1B18] antialiased">
      <header className="border-b border-[#E5DEC9] bg-[#FBF8F3]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C8531E] uppercase">
              Expanded Edition · By Walusimbi Leon
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold tracking-tight text-[#1D1B18] sm:text-3xl">
              The Haters Joke
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['overview', 'Overview'],
                ['manuscript', 'Manuscript'],
                ['audiobooks', 'Audiobook Parts'],
                ['youtube', 'YouTube Metadata'],
                ['workflow', 'GitHub Workflow'],
              ] as [TabKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-[#1D1B18] text-[#FAF6EF]'
                    : 'border border-[#DDD4C0] bg-white text-[#4A453C] hover:border-[#C8531E] hover:text-[#1D1B18]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {activeTab === 'overview' && (
          <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-lg border border-[#E2D9C5] bg-white shadow-sm">
                <img
                  src="/src/assets/images/marketing_cover_1797477525866.jpg"
                  alt="Marketing cover for The Haters Joke by Walusimbi Leon"
                  referrerPolicy="no-referrer"
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => downloadTextFile('manuscript.txt', manuscriptRaw)}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C8531E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#AE4515]"
              >
                <Download className="h-4 w-4" />
                Download Full manuscript.txt
              </button>
            </div>

            <div className="space-y-6">
              <section className="rounded-lg border border-[#E5DEC9] bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-bold text-[#1D1B18]">
                  Complete Production Package
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#575146]">
                  Expanded from the original 9,337-word draft into a 6-part, 19-chapter comedy novel
                  ready for print, e-book, and automated 4-part Kokoro TTS YouTube audiobook production.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-md border border-[#EDE6D6] bg-[#FAF6EF] p-4">
                    <p className="text-xs font-medium text-[#70695C] uppercase">Total Words</p>
                    <p className="mt-1 text-2xl font-bold text-[#C8531E]">
                      {totalWords.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#EDE6D6] bg-[#FAF6EF] p-4">
                    <p className="text-xs font-medium text-[#70695C] uppercase">Structure</p>
                    <p className="mt-1 text-2xl font-bold text-[#1D1B18]">6 Parts</p>
                  </div>
                  <div className="rounded-md border border-[#EDE6D6] bg-[#FAF6EF] p-4">
                    <p className="text-xs font-medium text-[#70695C] uppercase">Chapters</p>
                    <p className="mt-1 text-2xl font-bold text-[#1D1B18]">{chapters.length}</p>
                  </div>
                  <div className="rounded-md border border-[#EDE6D6] bg-[#FAF6EF] p-4">
                    <p className="text-xs font-medium text-[#70695C] uppercase">Kokoro TTS</p>
                    <p className="mt-1 text-lg font-bold text-[#1D1B18]">af_heart · 0.85x</p>
                  </div>
                </div>
              </section>

              <section className="rounded-lg border border-[#E5DEC9] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-[#1D1B18]">
                    4 Audiobook Video Covers (YouTube/Audiobooks/Photos)
                  </h3>
                  <span className="text-xs font-medium text-[#70695C]">128k MP3 · Speed 0.85</span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {PART_ENTRIES.map((entry) => (
                    <div
                      key={entry.part}
                      className="overflow-hidden rounded-md border border-[#E5DEC9] bg-[#FAF6EF]"
                    >
                      <img
                        src={entry.image}
                        alt={entry.title}
                        referrerPolicy="no-referrer"
                        className="aspect-video w-full object-cover"
                      />
                      <div className="flex items-center justify-between px-3 py-2.5">
                        <div>
                          <p className="text-sm font-semibold text-[#1D1B18]">{entry.title}</p>
                          <p className="text-xs text-[#6B6458]">
                            {countWords(entry.script).toLocaleString()} words (Kokoro-cleaned)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPart(entry.part);
                            setActiveTab('audiobooks');
                          }}
                          className="rounded border border-[#D4CBB6] bg-white px-2.5 py-1 text-xs font-medium text-[#1D1B18] hover:border-[#C8531E]"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'manuscript' && (
          <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
            <aside className="max-h-[75vh] overflow-y-auto rounded-lg border border-[#E5DEC9] bg-white p-3 shadow-sm">
              <div className="mb-3 flex items-center justify-between px-2 pt-1">
                <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#6B6458] uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-[#C8531E]" /> Chapters ({chapters.length})
                </span>
                <button
                  type="button"
                  onClick={() => downloadTextFile('manuscript.txt', manuscriptRaw)}
                  className="text-xs font-semibold text-[#C8531E] hover:underline"
                >
                  Save .txt
                </button>
              </div>
              <div className="space-y-1">
                {chapters.map((ch, idx) => {
                  const firstLine = ch.split('\n')[0] || `Chapter ${idx + 1}`;
                  return (
                    <button
                      key={firstLine}
                      type="button"
                      onClick={() => setSelectedChapter(idx)}
                      className={`w-full rounded px-3 py-2 text-left text-xs leading-snug transition ${
                        selectedChapter === idx
                          ? 'bg-[#1D1B18] font-semibold text-[#FAF6EF]'
                          : 'text-[#4A453C] hover:bg-[#F5EFE3]'
                      }`}
                    >
                      {firstLine}
                    </button>
                  );
                })}
              </div>
            </aside>

            <article className="max-h-[75vh] overflow-y-auto rounded-lg border border-[#E5DEC9] bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center justify-between border-b border-[#EFE8D8] pb-3 text-xs text-[#70695C]">
                <span>Chapter Words: {countWords(chapters[selectedChapter] || '').toLocaleString()}</span>
                <span>Total Book: {totalWords.toLocaleString()} words</span>
              </div>
              <div className="space-y-4 font-serif text-base leading-relaxed text-[#25221E] whitespace-pre-wrap">
                {chapters[selectedChapter] || ''}
              </div>
            </article>
          </div>
        )}

        {activeTab === 'audiobooks' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {PART_ENTRIES.map((entry) => (
                <button
                  key={entry.part}
                  type="button"
                  onClick={() => setSelectedPart(entry.part)}
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition ${
                    selectedPart === entry.part
                      ? 'bg-[#C8531E] text-white'
                      : 'border border-[#DDD4C0] bg-white text-[#4A453C] hover:border-[#C8531E]'
                  }`}
                >
                  <Headphones className="h-4 w-4" />
                  Part {entry.part} ({countWords(entry.script).toLocaleString()} words)
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-lg border border-[#E5DEC9] bg-white shadow-sm">
                  <img
                    src={currentPart.image}
                    alt={currentPart.title}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-bold text-[#1D1B18]">
                      {currentPart.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B6458]">
                      Path: YouTube/Audiobooks/parts/{currentPart.title}.txt
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-[#4A453C]">
                      {currentPart.chapters.map((ch) => (
                        <li key={ch}>• {ch}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(`${currentPart.title}.txt`, currentPart.script)
                      }
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#1D1B18] px-3 py-2 text-xs font-semibold text-white hover:bg-[#34302A]"
                    >
                      <FileAudio className="h-4 w-4" />
                      Download Cleaned TTS Script
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-h-[70vh] overflow-y-auto rounded-lg border border-[#E5DEC9] bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center justify-between border-b border-[#EFE8D8] pb-2">
                  <span className="text-xs font-semibold text-[#6B6458] uppercase">
                    Kokoro TTS Preview (af_heart · cleaned characters)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`part-${currentPart.part}`, currentPart.script)}
                    className="flex items-center gap-1 text-xs font-medium text-[#C8531E]"
                  >
                    {copiedId === `part-${currentPart.part}` ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Script
                      </>
                    )}
                  </button>
                </div>
                <pre className="font-sans text-sm leading-relaxed text-[#2A2621] whitespace-pre-wrap">
                  {currentPart.script.slice(0, 14000)}
                  {currentPart.script.length > 14000
                    ? '\n\n... (Download full file to view all text)'
                    : ''}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'youtube' && (
          <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8D8] pb-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#C8531E]" />
                <h2 className="font-serif text-xl font-bold">YouTube/YouTube metadata.txt</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('yt-meta', metadataRaw)}
                  className="flex items-center gap-1.5 rounded border border-[#D4CBB6] px-3 py-1.5 text-xs font-semibold text-[#1D1B18] hover:border-[#C8531E]"
                >
                  {copiedId === 'yt-meta' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8531E]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy All
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => downloadTextFile('YouTube metadata.txt', metadataRaw)}
                  className="flex items-center gap-1.5 rounded bg-[#C8531E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#AE4515]"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </button>
              </div>
            </div>
            <pre className="max-h-[70vh] overflow-y-auto rounded bg-[#FAF6EF] p-5 font-mono text-xs leading-relaxed text-[#2A2621] whitespace-pre-wrap">
              {metadataRaw}
            </pre>
          </div>
        )}

        {activeTab === 'workflow' && (
          <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8D8] pb-4">
              <div className="flex items-center gap-2">
                <Film className="h-5 w-5 text-[#C8531E]" />
                <h2 className="font-serif text-xl font-bold">
                  .github/workflows/audiobook-video-text-overlay.yml
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('wf', workflowRaw)}
                className="flex items-center gap-1.5 rounded border border-[#D4CBB6] px-3 py-1.5 text-xs font-semibold text-[#1D1B18] hover:border-[#C8531E]"
              >
                {copiedId === 'wf' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C8531E]" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy YAML
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-[70vh] overflow-y-auto rounded bg-[#1D1B18] p-5 font-mono text-xs leading-relaxed text-[#F4EFE4] whitespace-pre-wrap">
              {workflowRaw}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
