'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { StepProps } from './types'

export function StepAccount({ data, updateData, errors }: StepProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Let's get started</h2>
                <p className="text-white/60">Create an account to save your watchlists and get personalized recommendations.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={data.email}
                        onChange={(e) => updateData({ email: e.target.value })}
                        className={`bg-white/5 border-white/10 ${errors?.email ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                    />
                    {errors?.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={data.password}
                            onChange={(e) => updateData({ password: e.target.value })}
                            className={`bg-white/5 border-white/10 ${errors?.password ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                        />
                        {errors?.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            value={data.confirmPassword || ''}
                            onChange={(e) => updateData({ confirmPassword: e.target.value })}
                            className={`bg-white/5 border-white/10 ${errors?.confirmPassword ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                        />
                        {errors?.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword}</p>}
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-xs text-white/40 leading-relaxed">
                        By continuing, you agree to our Terms of Service and Privacy Policy. We'll use your email to send you updates and recommendations.
                    </p>
                </div>
            </div>
        </div>
    )
}
