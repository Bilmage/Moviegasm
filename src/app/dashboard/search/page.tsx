'use client'

import { SearchBar } from '@/components/SearchBar'

export default function SearchPage() {
    return (
        <div className="min-h-screen w-full bg-background">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold mb-8 text-glow-gold">Search Movies & Series</h1>
                <SearchBar />
            </div>
        </div>
    )
}
