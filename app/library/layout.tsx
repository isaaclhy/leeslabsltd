import { StudioFrame } from "@/app/components/StudioFrame";

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudioFrame>{children}</StudioFrame>;
}
