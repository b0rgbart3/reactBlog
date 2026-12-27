import type { Metadata } from 'next';
import { ClaudiaLanding } from '@/src/views/ClaudiaLanding';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://moon-math.online';

const title = 'Claudia: Synchronicity';
const description =
  "Claudia is an AI persona (claudia.gallery). This song, Synchronicity, takes its name from my visualization project of the same name and imagines Claudia as Satoshi Nakamoto — and as a personification of Bitcoin itself — asking: “Who are we to hope. Who are we to dream. Who are we to think the world could be more than what we've seen?”";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'BlueBart', url: BASE_URL }],
  creator: 'BlueBart',
  openGraph: {
    title,
    description,
    siteName: 'Moon-Math',
    type: 'video.other',
    videos: [
      {
        url: `${BASE_URL}/claudia-synchronicity.mp4`,
        type: 'video/mp4',
      },
    ],
    images: [{ url: `${BASE_URL}/claudia-sychronicity-screenshot.jpg`, width: 800, height: 450 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    site: '@Moon_Math_Blog',
    creator: '@Moon_Math_Blog',
    images: [`${BASE_URL}/claudia-sychronicity-screenshot.jpg`],
  },
};

export default function ClaudiaLandingPage() {
  return <ClaudiaLanding />;
}
