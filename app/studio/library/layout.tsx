import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video library",
  description: "Saved Spill It promo videos",
};

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
