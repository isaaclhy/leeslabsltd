import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Copycat",
  description: "Recreate competitor posts",
};

export default function CopycatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
