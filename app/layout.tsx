import { cn } from '@/utils';
import { Inter } from "next/font/google";
import { Providers } from './providers';
import type { Metadata } from 'next';
import { getStoreProfile } from '@/services/store.service';

import './globals.css';


const inter = Inter({subsets:['latin'], variable:'--font-sans', display:'swap'});

export async function generateMetadata(): Promise<Metadata> {
  const store = await getStoreProfile();

  return {
    title: store.seo.metaTitle,
    description: store.description,
    openGraph: {
      type:'website',
      locale:'id_ID',
      siteName:store.name,
      title: store.seo.metaTitle,
      description: store.seo.metaDescription,
      images: [
        {
          url: store.seo.ogImage,
          width: 800,
          height: 800,
          alt: store.name,
        }
      ],
    },
    keywords: [
      store.name,
      ...(store.seo.keywords ?? []),
    ],
    icons: {
      icon: '/favicon.ico',
    },
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
    },
    authors: [
      { name: store.name }
    ],
    creator: store.name,
    applicationName: store.name,
    category: "shopping",

    twitter:{
      card: 'summary_large_image',
      title: store.name,
      description: store.description,
      images: store.seo.ogImage
    },
  }
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={cn("font-sans", inter.variable)}>
      <body className="bg-gray-50 antialiased min-h-screen">
        <Providers>
          <main>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
