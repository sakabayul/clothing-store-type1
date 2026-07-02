'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';
import { HelpCircle, RefreshCw, Truck, ShieldCheck, FileText } from 'lucide-react';

// Import sub-contents
import { FaqsContent } from './tab-contents/faqs-content';
import { ReturnsContent } from './tab-contents/returns-content';
import { ShippingContent } from './tab-contents/shipping-content';
import { PrivacyContent } from './tab-contents/privacy-content';
import { TermsContent } from './tab-contents/terms-content';

function InfoTabsInner() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'faqs';

  return (
    <Tabs defaultValue={defaultTab} key={defaultTab} className="w-full">
      <div className="flex justify-start md:justify-center mb-8 w-full overflow-x-auto no-scrollbar scroll-smooth">
        <TabsList className="flex md:grid w-max md:w-full max-w-3xl md:grid-cols-5 bg-muted/80 p-1 rounded-xl shrink-0 gap-1 md:gap-0">
          <TabsTrigger value="faqs" className="!text-xs font-bold uppercase tracking-wider gap-1.5 shrink-0 whitespace-nowrap rounded-lg">
            <HelpCircle className="h-3.5 w-3.5 shrink-0" /> FAQs
          </TabsTrigger>
          
          <TabsTrigger value="returns" className="!text-xs font-bold uppercase tracking-wider gap-1.5 shrink-0 whitespace-nowrap rounded-lg">
            <RefreshCw className="h-3.5 w-3.5 shrink-0" /> Returns
          </TabsTrigger>
          
          <TabsTrigger value="shipping" className="!text-xs font-bold uppercase tracking-wider gap-1.5 shrink-0 whitespace-nowrap rounded-lg">
            <Truck className="h-3.5 w-3.5 shrink-0" /> Shipping
          </TabsTrigger>
          
          <TabsTrigger value="privacy" className="!text-xs font-bold uppercase tracking-wider gap-1.5 shrink-0 whitespace-nowrap rounded-lg">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" /> Privacy
          </TabsTrigger>
          
          <TabsTrigger value="terms" className="!text-xs font-bold uppercase tracking-wider gap-1.5 shrink-0 whitespace-nowrap rounded-lg">
            <FileText className="h-3.5 w-3.5 shrink-0" /> Terms
          </TabsTrigger>
        </TabsList>
      </div>

      {/* TABS CONTENT MANAGER */}
      <TabsContent value="faqs" className="w-full focus-visible:ring-0 focus-visible:outline-none max-w-4xl mx-auto">
        <FaqsContent />
      </TabsContent>

      <TabsContent value="returns" className="w-full focus-visible:ring-0 focus-visible:outline-none max-w-4xl mx-auto">
        <ReturnsContent />
      </TabsContent>

      <TabsContent value="shipping" className="w-full focus-visible:ring-0 focus-visible:outline-none max-w-4xl mx-auto">
        <ShippingContent />
      </TabsContent>

      <TabsContent value="privacy" className="w-full focus-visible:ring-0 focus-visible:outline-none max-w-4xl mx-auto">
        <PrivacyContent />
      </TabsContent>

      <TabsContent value="terms" className="w-full focus-visible:ring-0 focus-visible:outline-none max-w-4xl mx-auto">
        <TermsContent />
      </TabsContent>
    </Tabs>
  );
}

export function InfoTabs() {
  return (
    <Suspense fallback={
      <div className="w-full flex justify-center py-12 text-sm text-muted-foreground animate-pulse">
        Memuat informasi...
      </div>
    }>
      <InfoTabsInner />
    </Suspense>
  );
}