'use client';

import { usePathname } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const STANDALONE_ROUTES = new Set(['/iamvector', '/products/iamvector']);

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome = pathname ? STANDALONE_ROUTES.has(pathname) : false;

  return (
    <>
      {!hideChrome && <Nav />}
      {children}
      {!hideChrome && <Footer />}
    </>
  );
}
