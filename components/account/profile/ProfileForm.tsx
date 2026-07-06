'use client';

import { Separator } from '@/components/ui/separator';
import { SecurityForm } from './SecurityForm';
import { PersonalInfoForm } from './PersonalInfoForm';
import type { PersonalInfoFormValues } from '@/schemas/personal.schema';

const DUMMY_USER_PROFILE: PersonalInfoFormValues = {
  firstName: "Alex",
  lastName: "Morgan",
  email: "alex.morgan@email.com",
  phone: "081234567890",
  genderPreference: "men",
  sizePreference: "l"
};

export function ProfileForm() {
  return (
    <div className="space-y-8 text-foreground bg-background">
      <PersonalInfoForm initialData={DUMMY_USER_PROFILE} />
      <Separator className="bg-border/60" />
      <SecurityForm />
    </div>
  );
}