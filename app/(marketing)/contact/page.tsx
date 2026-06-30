'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  MapPin, 
  Mail, 
  Clock, 
  Send, 
  Loader2, 
  MessageSquare 
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import {
  Button,
  Input,
  Textarea,
  Card,
  CardContent,
} from '@/components/ui';
import { contactSchema, type ContactInput } from '@/schemas/contact.schema';

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactInput) => {
    setIsLoading(true);
    try {
      // Integrasikan dengan API route kirim email / database Anda di sini
      console.log('Contact Data:', data);
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi API
      alert('Pesan Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.');
      reset(); // Reset form setelah berhasil
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-12 text-foreground">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            <MessageSquare className="h-3.5 w-3.5" />
            Hubungi Kami
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Ada Pertanyaan? Kami Siap Membantu
          </h1>
          <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed">
            Kritik, saran, atau kendala mengenai pesanan pakaian Anda? Hubungi customer service operasional kami di bawah ini.
          </p>
        </div>

        {/* Main Content: Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* SISI KIRI: Informasi Kontak Operasional Toko (5 Kolom) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card Alamat */}
            <Card className="border border-border shadow-sm">
              <CardContent className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">Alamat Studio</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    Jl. Fashion Blok B No. 123, South Jakarta, Jakarta, Indonesia
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Card Email */}
            <Card className="border border-border shadow-sm">
              <CardContent className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">Email Dukungan</h3>
                  <p className="text-sm text-muted-foreground font-light">support@tokobajuonline.com</p>
                  <p className="text-xs text-muted-foreground/80">Waktu respons cepat dalam kurun waktu 24 jam.</p>
                </div>
              </CardContent>
            </Card>

            {/* Card Kontak Ringkas / WA */}
            <Card className="border border-border shadow-sm">
              <CardContent className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-green-500/10 text-green-600 border border-green-500/20 shrink-0">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">WhatsApp Hotline</h3>
                  <p className="text-sm text-muted-foreground font-light">+62 812-3456-7890</p>
                  <a 
                    href="https://wa.me/6281234567890" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block text-xs font-bold text-green-600 hover:underline pt-1"
                  >
                    Chat Sekarang (Fast Response) →
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Card Jam Kerja */}
            <Card className="border border-border shadow-sm">
              <CardContent className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">Jam Operasional</h3>
                  <p className="text-sm text-muted-foreground font-light">Senin - Jumat: 09.00 - 18.00 WIB</p>
                  <p className="text-sm text-muted-foreground font-light">Sabtu: 09.00 - 15.00 WIB</p>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* SISI KANAN: Form Kontak Interaktif (7 Kolom) */}
          <div className="lg:col-span-7">
            <Card className="border border-border bg-card text-card-foreground shadow-md rounded-2xl p-2 sm:p-4">
              <CardContent className="p-4 sm:p-6">
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  
                  {/* Grid Nama & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Nama Lengkap
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Nama anda..."
                        disabled={isLoading}
                        {...register('name')}
                        className={`border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                          errors.name ? 'border-destructive focus-visible:ring-destructive' : ''
                        }`}
                      />
                      {errors.name && (
                        <p className="text-destructive font-medium text-xs">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Alamat Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        disabled={isLoading}
                        {...register('email')}
                        className={`border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                          errors.email ? 'border-destructive focus-visible:ring-destructive' : ''
                        }`}
                      />
                      {errors.email && (
                        <p className="text-destructive font-medium text-xs">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Subjek */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Subjek Pesan
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      placeholder="Kendala Pengiriman / Retur Ukuran Pakaian"
                      disabled={isLoading}
                      {...register('subject')}
                      className={`border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                        errors.subject ? 'border-destructive focus-visible:ring-destructive' : ''
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-destructive font-medium text-xs">{errors.subject.message}</p>
                    )}
                  </div>

                  {/* Isi Pesan */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Isi Pesan Detail
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tuliskan detail pertanyaan atau keluhan Anda di sini secara lengkap..."
                      rows={5}
                      disabled={isLoading}
                      {...register('message')}
                      className={`border-border bg-background text-foreground focus-visible:ring-primary rounded-lg resize-none leading-relaxed ${
                        errors.message ? 'border-destructive focus-visible:ring-destructive' : ''
                      }`}
                    />
                    {errors.message && (
                      <p className="text-destructive font-medium text-xs">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Button Submit */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-fit h-11 px-6 font-bold text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ml-auto"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Mengirimkan Pesan...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Kirim Pesan
                      </>
                    )}
                  </Button>

                </form>

              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
}