import type { Metadata } from 'next';
import ProjectsContent from './ProjectsContent';

export const metadata: Metadata = {
  title: 'Projects & Applications',
  description: 'Discover how SG Group granite transforms spaces — from residential countertops to architectural facades, commercial lobbies to hospitality interiors.',
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
