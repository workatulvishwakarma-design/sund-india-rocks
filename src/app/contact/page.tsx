import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with SG Group for granite inquiries, export partnerships, and business opportunities. Request a quote or schedule a facility visit.',
};

export default function ContactPage() {
  return <ContactContent />;
}
