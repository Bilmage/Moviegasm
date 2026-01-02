'use client'

import React from 'react'
import { Label } from '@/components/ui/label'
import { StepProps } from './types'

const platforms = [
    { id: 'netflix', name: 'Netflix', color: 'bg-[#E50914]' },
    { id: 'disney', name: 'Disney+', color: 'bg-[#006E99]' },
    { id: 'prime', name: 'Prime Video', color: 'bg-[#00A8E1]' },
    { id: 'hbo', name: 'HBO Max', color: 'bg-[#991BFA]' },
    { id: 'apple', name: 'Apple TV+', color: 'bg-[#FFFFFF]' },
]

const languages = ['English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Korean']

export function StepAdvanced({ data, updateData, errors }: StepProps) {
    const togglePlatform = (platformId: string) => {
        const currentPlatforms = [...data.platforms]
        if (currentPlatforms.includes(platformId)) {
            updateData({ platforms: currentPlatforms.filter(p => p !== platformId) })
        } else {
            updateData({ platforms: [...currentPlatforms, platformId] })
        }
    }

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">One last thing</h2>
                <p className="text-white/60">Fine-tune your experience with platforms and language.</p>
            </div>

            <div className="space-y-6">
                <div className="space-y-3">
                    <Label className="text-base">Streaming platforms you use</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {platforms.map((platform) => {
                            const isSelected = data.platforms.includes(platform.id)
                            return (
                                <button
                                    key={platform.id}
                                    onClick={() => togglePlatform(platform.id)}
                                    className={`p-3 rounded-xl border flex items-center justify-center gap-2 transition-all duration-200 ${isSelected
                                        ? 'bg-white/10 border-primary text-white ring-1 ring-primary'
                                        : 'bg-white/5 border-white/10 text-white/40 hover:border-white/30 hover:text-white'
                                        }`}
                                >
                                    <div className={`w-2 h-2 rounded-full ${platform.color}`} />
                                    <span className="text-sm font-medium">{platform.name}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-base">Preferred Language</Label>
                    <div className="flex flex-wrap gap-2">
                        {languages.map((lang) => {
                            const isSelected = data.language === lang
                            return (
                                <button
                                    key={lang}
                                    onClick={() => updateData({ language: lang })}
                                    className={`px-4 py-2 rounded-lg border text-sm transition-all duration-200 ${isSelected
                                        ? 'bg-white text-black font-bold border-white'
                                        : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                                        }`}
                                >
                                    {lang}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
            {errors?.platforms && <p className="text-xs text-red-400 mt-2">{errors.platforms}</p>}
        </div>
    )
}
