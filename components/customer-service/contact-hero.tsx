import { Button, Card, CardContent } from '@/components/ui';
import { MessageSquare, Mail, Clock, ArrowRight } from 'lucide-react';


export function ContactHero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="border border-border/60 bg-muted/30">
        <CardContent className="p-5 flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm uppercase tracking-wide text-foreground">Live Chat WhatsApp</h3>
            <p className="text-xs text-muted-foreground font-light">Respon cepat operasional harian.</p>
            <Button variant="link" className="p-0 h-auto text-xs font-bold text-primary gap-1 group mt-1">
              Hubungi Sekarang <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60 bg-muted/30">
        <CardContent className="p-5 flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
            <Mail className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm uppercase tracking-wide text-foreground">Email Support</h3>
            <p className="text-xs text-muted-foreground font-light">cs@viberetail.com (Maks. 24 Jam).</p>
            <Button variant="link" className="p-0 h-auto text-xs font-bold text-primary gap-1 group mt-1">
              Kirim Email <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60 bg-muted/30">
        <CardContent className="p-5 flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
            <Clock className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm uppercase tracking-wide text-foreground">Jam Operasional</h3>
            <p className="text-xs text-muted-foreground font-light">Senin - Minggu: 09.00 - 21.00 WIB</p>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-500 font-semibold mt-1.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Tim CS Online
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}