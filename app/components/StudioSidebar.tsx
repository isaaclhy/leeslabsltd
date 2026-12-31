"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const STUDIO_LINKS = [
  { href: "/studio/copycat", label: "Copycat" },
  { href: "/studio/library", label: "Video library" },
] as const;

export function StudioSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-40 shrink-0 flex-col border-r border-zinc-200 bg-white px-3 py-4 dark:border-zinc-800 dark:bg-zinc-950 sm:w-52 sm:px-4">
      <p className="px-2 text-xs font-medium uppercase tracking-wide text-zinc-500">
        Studio
      </p>
      <nav className="mt-4 flex flex-col gap-1" aria-label="Studio">
        {STUDIO_LINKS.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-lg px-2 py-2 text-sm font-medium ${
                active
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
