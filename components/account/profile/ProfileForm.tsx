import { Separator } from '@/components/ui';
import { SecurityForm } from './SecurityForm';
import { getUserProfile } from '@/services/user.service';
import { PersonalInfoForm } from './PersonalInfoForm';
import type { PersonalInfoFormValues } from '@/schemas/personal.schema';


const storeProfile = await getUserProfile();

export function ProfileForm() {
  const DATA: PersonalInfoFormValues = {
    firstName: storeProfile.profile.firstName,
    lastName: storeProfile.profile.lastName,
    email: storeProfile.email,
    phone: storeProfile.phone,
    genderPreference: storeProfile.profile.genderPreference,
    sizePreference: storeProfile.profile.sizePreference
  };

  return (
    <div className="space-y-8 text-foreground bg-background">
      <PersonalInfoForm initialData={DATA} />
      <Separator className="bg-border/60" />
      <SecurityForm email={storeProfile.email} />
    </div>
  );
}