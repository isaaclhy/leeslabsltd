import type { Metadata } from "next";
import { StudioFrame } from "@/app/components/StudioFrame";

export const metadata: Metadata = {
  title: "Studio",
  description: "Internal Lees Labs studio tools",
  robots: { index: false, follow: false },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudioFrame>{children}</StudioFrame>;
}
