/* eslint-disable @next/next/no-img-element */

"use client";

import { useState } from 'react';
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { SignInForm } from "@/components/auth/SignInForm";
import { OnboardingForm } from "@/components/auth/OnboardingForm";
import { Button } from '@/components/ui/button';

export default function Home() {
  const { data: session, status } = useSession()
  const [showRegistration, setShowRegistration] = useState(false)

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (session) {
    redirect('/dashboard')
  }

  // Development bypass - remove this in production
  const handleDevLogin = () => {
    redirect('/dashboard')
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm space-y-4">
            {showRegistration ? (
              <OnboardingForm onBackToLogin={() => setShowRegistration(false)} />
            ) : (
              <>
                <SignInForm />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Don&apos;t have an account?{' '}
                    <button
                      onClick={() => setShowRegistration(true)}
                      className="text-primary font-bold hover:underline"
                    >
                      Sign up for free
                    </button>
                  </p>
                </div>
              </>
            )}

            {/* Development bypass button - remove in production */}
            {process.env.NODE_ENV === 'development' && !showRegistration && (
              <div className="text-center pt-4 border-t border-white/5">
                <button
                  onClick={handleDevLogin}
                  className="text-sm text-muted-foreground hover:text-foreground underline"
                >
                  Skip Authentication (Dev Only)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="/Moviegasm.png"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
