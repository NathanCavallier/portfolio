// filepath: [layout.tsx](http://_vscodecontentref_/3)
import type { Metadata } from 'next';
import DashboardLayoutClient from './page';

export const metadata: Metadata = {
  title: 'Alice - Mon Dashboard',
  description: 'Votre centre de contrôle personnel avec Alice.',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}