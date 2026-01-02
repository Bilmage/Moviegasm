'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'

import { StepProps } from './types'

const genres = [
    'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
    'Documentary', 'Drama', 'Family', 'Fantasy', 'History',
    'Horror', 'Music', 'Mystery', 'Romance', 'Science Fiction',
    'TV Movie', 'Thriller', 'War', 'Western'
]

export function StepPreferences({ data, updateData, errors }: StepProps) {
    const toggleGenre = (genre: string) => {
        const currentGenres = [...data.genres]
        if (currentGenres.includes(genre)) {
            updateData({ genres: currentGenres.filter(g => g !== genre) })
        } else {
            updateData({ genres: [...currentGenres, genre] })
        }
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">What do you like?</h2>
                <p className="text-white/60">Select at least 3 genres to help us tune your feed.</p>
            </div>

            <div className="flex flex-wrap gap-2">
                {genres.map((genre) => {
                    const isSelected = data.genres.includes(genre)
                    return (
                        <button
                            key={genre}
                            onClick={() => toggleGenre(genre)}
                            className={`px-4 py-2 rounded-full border transition-all duration-200 ${isSelected
                                ? 'bg-primary border-primary text-black font-bold shadow-[0_0_10px_rgba(234,67,53,0.4)]'
                                : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                                }`}
                        >
                            {genre}
                        </button>
                    )
                })}
            </div>

            <div className="mt-4 flex flex-col gap-2">
                <p className="text-sm text-white/40">
                    Selected: <span className="text-primary font-bold">{data.genres.length}</span> genres
                </p>
                {errors?.genres && <p className="text-xs text-red-400">{errors.genres}</p>}
            </div>
        </div>
    )
}
