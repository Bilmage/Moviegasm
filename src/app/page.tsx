/* eslint-disable @next/next/no-img-element */

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { SignInForm } from "@/components/auth/SignInForm";
import Link from 'next/link'

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await import('next/headers').then(h => h.headers()),
  })

  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs space-y-4">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold">Welcome to MovieGasm</h1>
              <p className="text-muted-foreground">Sign in to explore movies</p>
            </div>
            <SignInForm />
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link
                  href="/auth/signup"
                  className="font-medium text-primary hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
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
