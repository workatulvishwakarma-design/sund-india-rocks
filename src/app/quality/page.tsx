import type { Metadata } from 'next';
import QualityContent from './QualityContent';

export const metadata: Metadata = {
  title: 'Quality & Technology',
  description: 'World-class machinery from Italy, Germany, India, and China combined with rigorous quality protocols — ensuring every granite slab meets international standards.',
};

export default function QualityPage() {
  return <QualityContent />;
}
