'use client';

import React from 'react';
import { Input, Button } from '@/components/ui';
import { addressSchema } from '../schema/checkout.schema';
import { useCheckoutStore } from '@/stores';
import type { Address } from '@/models';

interface CheckoutAddressFormProps {
  onNext?: () => void;
}

export const CheckoutAddressForm: React.FC<CheckoutAddressFormProps> = ({ onNext }) => {
  const { address, setAddress, setStep } = useCheckoutStore();
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [formData, setFormData] = React.useState<Address>(
    address || {
      fullName: '',
      phone: '',
      street: '',
      city: '',
      postalCode: '',
      province: '',
    },
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validasi menggunakan Zod safeParse
    const result = addressSchema.safeParse(formData);

    if (!result.success) {
      // Petakan flatten error dari Zod ke format Record<string, string>
      const formattedErrors: Record<string, string> = {};
      
      result.error.issues.forEach((issue) => {
        const path = issue.path[0] as string;
        // Ambil error pertama saja jika satu field punya banyak error
        if (!formattedErrors[path]) {
          formattedErrors[path] = issue.message;
        }
      });

      setErrors(formattedErrors);
      setIsSubmitting(false);
      return;
    }

    // Jika validasi sukses, result.data berisi data yang sudah tervalidasi dengan benar
    setErrors({});
    setAddress(result.data as Address);
    setStep('shipping');
    onNext?.();

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Hapus pesan error untuk field terkait saat user mulai mengetik ulang
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Address</h2>

      <Input
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        required
      />

      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        placeholder="+62 or 0..."
        required
      />

      <Input
        label="Street Address"
        name="street"
        value={formData.street}
        onChange={handleChange}
        error={errors.street}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          error={errors.city}
          required
        />

        <Input
          label="Postal Code"
          name="postalCode"
          value={formData.postalCode}
          onChange={handleChange}
          error={errors.postalCode}
          placeholder="5 digits"
          required
        />
      </div>

      <Input
        label="Province"
        name="province"
        value={formData.province}
        onChange={handleChange}
        error={errors.province}
        required
      />

      <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full">
        Next: Choose Shipping
      </Button>
    </form>
  );
};