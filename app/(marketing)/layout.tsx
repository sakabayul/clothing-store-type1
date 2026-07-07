import { Footer, Header } from '@/components/layout';
import { Toaster } from '@/components/ui';


export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <Toaster position="top-center" richColors />
    </>
  );
}