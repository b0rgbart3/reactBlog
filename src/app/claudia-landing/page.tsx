import type { Metadata } from 'next';
import { ClaudiaLanding } from '@/src/views/ClaudiaLanding';

export const metadata: Metadata = {
  title: 'Claudia: Synchronicity',
  description: 'Claudia: Synchronicity is an exploration of how AI and human creativity converge.',
};

export default function ClaudiaLandingPage() {
  return <ClaudiaLanding />;
}
