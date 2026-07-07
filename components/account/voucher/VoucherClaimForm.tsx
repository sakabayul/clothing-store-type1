'use client';

import { Search } from 'lucide-react';
import React, { useState } from 'react';
import { Button, Card, CardContent, Input } from '@/components/ui';


interface VoucherClaimFormProps {
  onClaim: (code: string) => void;
}

export function VoucherClaimForm({ onClaim }: VoucherClaimFormProps) {
  const [claimCode, setClaimCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimCode.trim()) return;
    onClaim(claimCode);
    setClaimCode('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="border border-border/60 bg-card shadow-xs">
        <CardContent className="p-4 sm:p-5 space-y-3">
          <label 
            htmlFor="claim-code" 
            className="text-xs font-bold uppercase tracking-wide text-muted-foreground block"
          >
            Punya Kode Voucher Khusus?
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Input 
                id="claim-code"
                placeholder="Masukkan kode promo (Contoh: DWSSUMMER)" 
                value={claimCode}
                onChange={(e) => setClaimCode(e.target.value.toUpperCase())}
                className="pl-10 h-11 border-border/80 text-sm uppercase font-mono tracking-wider focus-visible:ring-primary/20"
              />
            </div>
            <Button 
              type="submit"
              size="sm" 
              className="h-11 px-5 font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shrink-0"
            >
              Klaim
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}