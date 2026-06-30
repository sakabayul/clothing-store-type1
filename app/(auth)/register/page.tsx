import { RegisterForm } from '@/components/auth/register-form';

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <section
        className="hidden lg:flex bg-primary items-center justify-center p-10"
      >
        <div className="text-primary-foreground max-w-md">
          <h1 className="text-5xl font-bold">
            Belanja Lebih Mudah
          </h1>

          <p className="mt-5 opacity-90">
            Buat akun toko online Anda dan mulai menikmati pengalaman belanja terbaik.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center p-6">
        <RegisterForm />
      </section>
    </div>
  );
}
