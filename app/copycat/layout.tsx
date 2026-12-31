import type { Metadata } from "next";
import { StudioFrame } from "@/app/components/StudioFrame";

export const metadata: Metadata = {
  title: "Copycat",
  description: "Recreate competitor posts",
  robots: { index: false, follow: false },
};

export default function CopycatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudioFrame>{children}</StudioFrame>;
}
