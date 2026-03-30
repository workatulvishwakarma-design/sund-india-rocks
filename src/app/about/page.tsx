import type { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Two decades of granite leadership — learn about SG Group\'s journey from a focused tile manufacturer in 2000 to one of India\'s most trusted global granite solutions providers.',
};

export default function AboutPage() {
  return <AboutContent />;
}
