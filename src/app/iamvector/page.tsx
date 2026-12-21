import type { Metadata } from 'next';
import IamVectorLanding from '@/components/IamVectorLanding';

export const metadata: Metadata = {
  title: 'IamVector Clone',
  description: 'Standalone IamVector-style landing page built inside the Zasya site workspace.',
};

export default function IamVectorClonePage() {
  return <IamVectorLanding />;
}
