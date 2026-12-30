import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { AppEntry } from "./AppsAccordion";
import { SiteFooter } from "./SiteFooter";

export function appPageMetadata(app: AppEntry): Metadata {
  return {
    title: `${app.name} — Lees Labs Ltd`,
    description: app.description,
  };
}

export function AppPage({ app }: { app: AppEntry }) {
  return (
    <div className="page-bg flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-16 sm:py-24">
        <Link
          href="/"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          ← Lees Labs
        </Link>
        <Image
          src={app.icon}
          alt={app.iconAlt}
          width={72}
          height={72}
          className="mt-8 size-[4.5rem] rounded-[18px]"
        />
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
          {app.name}
        </h1>
        {app.status ? (
          <p className="mt-1 text-sm text-muted">{app.status}</p>
        ) : null}
        <p className="mt-4 max-w-prose text-[0.975rem] leading-relaxed text-muted">
          {app.description}
        </p>
        {app.highlights && app.highlights.length > 0 ? (
          <ul className="mt-4 space-y-1.5 text-sm text-foreground/85">
            {app.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {app.storeUrl ? (
          <p className="mt-5">
            <a
              href={app.storeUrl}
              className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            >
              View on the App Store
            </a>
          </p>
        ) : null}
        <SiteFooter />
      </main>
    </div>
  );
}
