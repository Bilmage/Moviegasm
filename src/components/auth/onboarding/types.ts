export interface OnboardingData {
    email: string;
    password: string;
    confirmPassword?: string;
    name: string;
    dob: string;
    location: string;
    genres: string[];
    language: string;
    platforms: string[];
}

export interface StepProps {
    data: OnboardingData
    updateData: (data: Partial<OnboardingData>) => void
    errors?: Record<string, string>
}
