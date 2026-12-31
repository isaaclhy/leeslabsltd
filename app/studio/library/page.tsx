import type { Metadata } from 'next';
import { VideoLibraryClient } from '@/app/studio/library/video-library-client';

export const metadata: Metadata = {
  title: 'Video library',
  description: 'Saved Spill It promo videos',
  robots: { index: false, follow: false },
};

export default function VideoLibraryPage() {
  return <VideoLibraryClient />;
}
