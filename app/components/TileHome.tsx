"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { AppEntry } from "./AppsAccordion";

const TILE = 76;
const GAP = 5;
const PAD = 5;
const PORTRAIT = 3;
const MIN_TILE = 48;

function fitGrid(width: number, height: number) {
  let best: { cols: number; rows: number; tile: number; score: number } | null =
    null;
  const maxCols = Math.max(4, Math.ceil(width / MIN_TILE));

  for (let cols = 4; cols <= maxCols; cols += 1) {
    const tileW = (width - PAD * 2 - (cols - 1) * GAP) / cols;
    if (tileW < MIN_TILE) break;

    const maxRows = Math.max(
      PORTRAIT,
      Math.floor((height - PAD * 2 + GAP) / (MIN_TILE + GAP)),
    );

    for (let rows = PORTRAIT; rows <= maxRows; rows += 1) {
      const tileH = (height - PAD * 2 - (rows - 1) * GAP) / rows;
      const tile = Math.min(tileW, tileH);
      if (tile < MIN_TILE) continue;

      const usedW = PAD * 2 + cols * tile + (cols - 1) * GAP;
      const usedH = PAD * 2 + rows * tile + (rows - 1) * GAP;
      if (usedW > width + 0.5 || usedH > height + 0.5) continue;

      const leftover = width - usedW + (height - usedH);
      const score = leftover + Math.abs(tile - TILE) * 8;
      if (!best || score < best.score) {
        best = { cols, rows, tile, score };
      }
    }
  }

  return best ?? { cols: 4, rows: PORTRAIT, tile: MIN_TILE, score: 0 };
}

const LEGAL_TILES = [
  { href: "/support", label: "Support", ariaLabel: "Support" },
  { href: "/terms", label: "Terms", ariaLabel: "Terms of Use" },
  { href: "/privacy", label: "Privacy", ariaLabel: "Privacy" },
] as const;

function isPortraitCell(index: number, cols: number) {
  const col = index % cols;
  const row = Math.floor(index / cols);
  return col < PORTRAIT && row < PORTRAIT;
}

function legalTile(index: number, cols: number, rows: number) {
  const col = index % cols;
  const row = Math.floor(index / cols);
  if (row !== rows - 1) return null;
  const slot = col - (cols - LEGAL_TILES.length);
  return slot >= 0 ? LEGAL_TILES[slot] : null;
}

function hashSeed(cols: number, rows: number, count: number) {
  let hash = 2166136261;
  const input = `${cols}x${rows}:${count}`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next ^= next + Math.imul(next ^ (next >>> 7), 61 | next);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rand: () => number) {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function cellGap(a: number, b: number, cols: number) {
  return Math.max(
    Math.abs((a % cols) - (b % cols)),
    Math.abs(Math.floor(a / cols) - Math.floor(b / cols)),
  );
}

function nearestGap(cell: number, picked: number[], cols: number) {
  if (picked.length === 0) return cols + 1;
  return Math.min(...picked.map((other) => cellGap(cell, other, cols)));
}

function appSlots(cols: number, rows: number, count: number) {
  const rand = mulberry32(hashSeed(cols, rows, count));
  const freeByRow: number[][] = Array.from({ length: rows }, () => []);
  const free: number[] = [];

  for (let index = 0; index < cols * rows; index += 1) {
    if (isPortraitCell(index, cols) || legalTile(index, cols, rows)) continue;
    freeByRow[Math.floor(index / cols)].push(index);
    free.push(index);
  }

  const rowOrder = shuffle(
    freeByRow.flatMap((cells, row) => (cells.length > 0 ? [row] : [])),
    rand,
  );
  const chosenRows: number[] = [];

  for (const gap of [2, 1, 0]) {
    for (const row of rowOrder) {
      if (chosenRows.length >= count) break;
      if (chosenRows.includes(row)) continue;
      if (chosenRows.every((chosen) => Math.abs(chosen - row) > gap)) {
        chosenRows.push(row);
      }
    }
    if (chosenRows.length >= count) break;
  }

  const usedCols = new Set<number>();
  const picked: number[] = [];

  for (const row of chosenRows) {
    const options = shuffle(freeByRow[row].slice(), rand);
    let best: number | null = null;
    let bestScore = Number.NEGATIVE_INFINITY;

    for (const cell of options) {
      const col = cell % cols;
      const spacing = nearestGap(cell, picked, cols);
      if (spacing < 2 && picked.length > 0) continue;

      const colPenalty = usedCols.has(col) ? 4 : 0;
      const nearCol = [...usedCols].some((used) => Math.abs(used - col) <= 1)
        ? 1.5
        : 0;
      const score = spacing * 3 - colPenalty - nearCol + rand() * 0.8;
      if (score > bestScore) {
        bestScore = score;
        best = cell;
      }
    }

    if (best == null) {
      best =
        options.find((cell) => nearestGap(cell, picked, cols) >= 1) ??
        options[0] ??
        null;
    }

    if (best == null) continue;
    picked.push(best);
    usedCols.add(best % cols);
  }

  const remaining = shuffle(
    free.filter((cell) => !picked.includes(cell)),
    rand,
  );

  while (picked.length < count && remaining.length > 0) {
    let bestIndex = 0;
    let bestGap = -1;
    for (let i = 0; i < remaining.length; i += 1) {
      const gap = nearestGap(remaining[i], picked, cols);
      if (gap > bestGap) {
        bestGap = gap;
        bestIndex = i;
      }
    }
    picked.push(remaining.splice(bestIndex, 1)[0]);
  }

  return picked;
}

export function TileHome({ apps }: { apps: AppEntry[] }) {
  const [grid, setGrid] = useState({ cols: 8, rows: 10, tile: TILE });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function measure() {
      const next = fitGrid(window.innerWidth, window.innerHeight);
      setGrid({ cols: next.cols, rows: next.rows, tile: next.tile });
      setReady(true);
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const slots = useMemo(
    () => appSlots(grid.cols, grid.rows, apps.length),
    [grid.cols, grid.rows, apps.length],
  );

  const slotToApp = useMemo(() => {
    const map = new Map<number, AppEntry>();
    slots.forEach((slot, i) => {
      if (apps[i]) map.set(slot, apps[i]);
    });
    return map;
  }, [slots, apps]);

  const total = grid.cols * grid.rows;

  return (
    <div className="tile-stage">
      <div
        className="tile-grid"
        style={
          {
            gridTemplateColumns: `repeat(${grid.cols}, ${grid.tile}px)`,
            gridTemplateRows: `repeat(${grid.rows}, ${grid.tile}px)`,
            "--tile": `${grid.tile}px`,
            visibility: ready ? "visible" : "hidden",
          } as CSSProperties
        }
      >
        {Array.from({ length: total }, (_, index) => {
          if (index === 0) {
            return (
              <a
                key="portrait"
                className="tile tile-portrait"
                href="https://www.linkedin.com/in/huanyoeilee/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Isaac Lee on LinkedIn"
              >
                <Image
                  src="/isaac-linkedin.jpg"
                  alt=""
                  fill
                  sizes="240px"
                  className="tile-portrait-img"
                  preload
                />
                <div className="tile-brand">
                  <h1>Lees Labs</h1>
                  <p>I&apos;m Isaac — here are the apps I&apos;ve built.</p>
                  <p className="tile-brand-meta">
                    <svg
                      className="tile-brand-linkedin"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"
                      />
                    </svg>
                    <span>© {new Date().getFullYear()} Lees Labs Ltd</span>
                  </p>
                </div>
              </a>
            );
          }

          if (isPortraitCell(index, grid.cols)) return null;

          const legal = legalTile(index, grid.cols, grid.rows);
          if (legal) {
            return (
              <Link
                key={index}
                href={legal.href}
                className="tile tile-link"
                aria-label={legal.ariaLabel}
              >
                <span className="tile-body tile-link-body">{legal.label}</span>
              </Link>
            );
          }

          const app = slotToApp.get(index);

          if (app) {
            return (
              <Link
                key={index}
                href={`/${app.id}`}
                className="tile tile-app"
                aria-label={app.name}
              >
                <Image
                  src={app.icon}
                  alt=""
                  width={TILE}
                  height={TILE}
                  className="tile-icon-img"
                />
              </Link>
            );
          }

          return (
            <span key={index} className="tile" aria-hidden="true">
              <span className="tile-body" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
