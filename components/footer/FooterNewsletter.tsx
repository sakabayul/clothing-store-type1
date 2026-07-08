'use client';

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Tempat integrasi API Newsletter (misal Mailchimp / Loop / Resend)
    setTimeout(() => {
      setIsLoading(false);
      setEmail('');
    }, 800);
  };

  return (
    <div className="space-y-2 pt-2">
      <h5 className="text-xs font-bold uppercase tracking-wider text-foreground">
        Dapatkan Info Promo & Diskon
      </h5>
      <form className="flex max-w-sm items-center gap-2" onSubmit={handleSubscribe}>
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="email" 
            placeholder="Alamat email Anda" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-9 h-9 bg-background border-border/80 text-sm focus-visible:ring-primary/20"
            required
            disabled={isLoading}
          />
        </div>
        <Button type="submit" size="sm" className="h-9 px-4 font-bold !text-xs uppercase tracking-wider" disabled={isLoading}>
          {isLoading ? '...' : 'Join'}
        </Button>
      </form>
    </div>
  );
}