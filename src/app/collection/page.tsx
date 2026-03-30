import type { Metadata } from 'next';
import CollectionContent from './CollectionContent';

export const metadata: Metadata = {
  title: 'Granite Collection',
  description: '45+ premium granite varieties processed to world-class standards — from iconic Absolute Black to exotic Blue Pearl. Explore our complete natural stone portfolio.',
};

export default function CollectionPage() {
  return <CollectionContent />;
}
