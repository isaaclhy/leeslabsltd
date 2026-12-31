import { studioFontClassName } from "@/app/studio-fonts";
import "@/app/studio.css";

export function StudioFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${studioFontClassName} min-h-dvh bg-zinc-50 font-sans text-zinc-900 antialiased dark:bg-black dark:text-zinc-50`}
    >
      {children}
    </div>
  );
}
