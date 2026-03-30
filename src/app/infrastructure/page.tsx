import type { Metadata } from 'next';
import InfrastructureContent from './InfrastructureContent';

export const metadata: Metadata = {
  title: 'Infrastructure',
  description: 'Eight state-of-the-art manufacturing facilities equipped with advanced machinery from Italy, Germany, India, and China — delivering world-class granite processing.',
};

export default function InfrastructurePage() {
  return <InfrastructureContent />;
}
