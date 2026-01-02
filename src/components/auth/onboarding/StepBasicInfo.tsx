'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { StepProps } from './types'

export function StepBasicInfo({ data, updateData, errors }: StepProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Tell us about yourself</h2>
                <p className="text-white/60">This helps us understand who we're recommending movies to.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        placeholder="John Doe"
                        value={data.name}
                        onChange={(e) => updateData({ name: e.target.value })}
                        className={`bg-white/5 border-white/10 ${errors?.name ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                    />
                    {errors?.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth</Label>
                        <Input
                            id="dob"
                            type="date"
                            value={data.dob}
                            onChange={(e) => updateData({ dob: e.target.value })}
                            className={`bg-white/5 border-white/10 [color-scheme:dark] ${errors?.dob ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                        />
                        {errors?.dob && <p className="text-xs text-red-400 mt-1">{errors.dob}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                            id="location"
                            placeholder="City, Country"
                            value={data.location}
                            onChange={(e) => updateData({ location: e.target.value })}
                            className={`bg-white/5 border-white/10 ${errors?.location ? 'border-red-500/50 ring-1 ring-red-500/50' : ''}`}
                        />
                        {errors?.location && <p className="text-xs text-red-400 mt-1">{errors.location}</p>}
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <p className="text-sm text-primary/80">
                        <strong>Why this?</strong> Your age and location help us filter content availability and relevance in your region.
                    </p>
                </div>
            </div>
        </div>
    )
}
