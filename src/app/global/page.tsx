import type { Metadata } from 'next';
import GlobalContent from './GlobalContent';

export const metadata: Metadata = {
  title: 'Global Presence',
  description: 'SG Group granite reaches projects and partners in 15+ nations — from the Middle East to Europe, Asia Pacific to the Americas.',
};

export default function GlobalPage() {
  return <GlobalContent />;
}
