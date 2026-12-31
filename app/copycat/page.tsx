"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CopycatPanel } from "@/app/components/CopycatPanel";
import { getImageTemplatesForApp } from "@/app/lib/apps";

const COPYCAT_COMPETITORS = [
  { id: "flamingo-cards", label: "Flamingo cards" },
  { id: "flamingo-convo", label: "Flamingo convo" },
  { id: "21-questions", label: "21 Questions" },
  { id: "its-all-about-loving-you", label: "It's all about loving you" },
  { id: "try-deepen", label: "Try deepen" },
  { id: "couple-cards", label: "Couple Cards" },
  { id: "hh-talk", label: "HH Talk" },
  { id: "golden-thoughts-daily", label: "Golden Thoughts Daily" },
  { id: "lvrsbae", label: ".lvrsbae" },
  { id: "spill-cards-app", label: "Spill Cards App" },
  { id: "we-deep-one", label: "We deep one" },
  { id: "couple-deep-questions", label: "Couple deep questions" },
  { id: "cray-cray-03", label: "Cray Cray 03" },
  { id: "cray-cray-7", label: "Cray Cray 7" },
  { id: "deep-questions-app", label: "Deep questions app" },
  { id: "flamingo-cards-tiktok", label: "Flamingo cards (TikTok)" },
  { id: "questions-for-tonight", label: "Questions for tonight" },
  { id: "couple-syx", label: "Couple syx" },
  { id: "misunderstood-cou4", label: "Misunderstood cou4" },
  { id: "sandra-writes-this", label: "Sandra writes this" },
  { id: "wedeep2", label: "wedeep2" },
  { id: "i-have-solutions-for-love", label: "I have solutions for love" },
] as const;

type CopycatCompetitorId = (typeof COPYCAT_COMPETITORS)[number]["id"];

const COPYCAT_TEMPLATE_IDS = [
  1, 2, 6, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
  30, 31, 32,
] as const;
type CopycatTemplateId = (typeof COPYCAT_TEMPLATE_IDS)[number];

export default function CopycatPage() {
  const [selectedCopycatCompetitorId, setSelectedCopycatCompetitorId] =
    useState<CopycatCompetitorId>("flamingo-cards");
  const [selectedCopycatTemplateId, setSelectedCopycatTemplateId] =
    useState<CopycatTemplateId>(1);
  const [copycatHookPosts, setCopycatHookPosts] = useState(false);

  return (
    <main className="mx-auto min-h-dvh w-full max-w-6xl overflow-x-hidden p-3 sm:p-4 md:p-6">
      <div className="mb-4 flex flex-col gap-4 sm:mb-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Copycat
            </h1>
            <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
              Pull posts from a competitor and recreate them.
            </p>
          </div>
          <Link
            href="/library"
            className="shrink-0 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700"
          >
            Library
          </Link>
        </div>
        <div className="flex w-full min-w-0 flex-col items-start gap-3">
          <div className="w-full max-w-md text-left">
            <label
              htmlFor="copycat-hook-posts"
              className="flex cursor-pointer select-none items-center gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              <input
                id="copycat-hook-posts"
                type="checkbox"
                checked={copycatHookPosts}
                onChange={(e) => setCopycatHookPosts(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600"
              />
              Use hook posts
            </label>
          </div>
          <div className="w-full text-left">
            <p className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Template
            </p>
            <div className="grid grid-cols-3 gap-2 md:grid-cols-9">
              {COPYCAT_TEMPLATE_IDS.map((templateId) => {
                const card = getImageTemplatesForApp("spill-it").find(
                  (c) => c.id === templateId,
                );
                const selected = selectedCopycatTemplateId === templateId;
                return (
                  <button
                    key={templateId}
                    type="button"
                    onClick={() => {
                      setSelectedCopycatTemplateId(templateId);
                    }}
                    title={card?.title ?? `Template ${templateId}`}
                    className={`min-w-0 rounded-lg border p-1.5 text-left transition-colors sm:p-1 ${
                      selected
                        ? "border-zinc-900 bg-zinc-100 dark:border-zinc-100 dark:bg-zinc-800"
                        : "border-zinc-200 bg-zinc-50 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800/60 dark:hover:border-zinc-500"
                    }`}
                  >
                    <div className="relative aspect-3/4 w-full overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-700">
                      {card?.coverSrc ? (
                        <Image
                          src={card.coverSrc}
                          alt={card.title}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                          {templateId}
                        </div>
                      )}
                    </div>
                    <p className="mt-1 truncate text-center text-[11px] font-medium text-zinc-700 dark:text-zinc-300 sm:text-[10px]">
                      {templateId}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <CopycatPanel
        competitorId={selectedCopycatCompetitorId}
        competitorOptions={COPYCAT_COMPETITORS}
        onCompetitorChange={(competitorId) =>
          setSelectedCopycatCompetitorId(competitorId as CopycatCompetitorId)
        }
        templateId={selectedCopycatTemplateId}
        useHookPosts={copycatHookPosts}
      />
    </main>
  );
}
