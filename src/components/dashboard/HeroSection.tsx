'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/button'
import { Play, Plus, Info, Volume2, VolumeX } from 'lucide-react'
import { useGetTrendingQuery, useGetVideosQuery } from '@/store/api/tmdbApi'
import { Movie, TVShow } from '@/store/interfaces/types'

export function HeroSection() {
    const [isMuted, setIsMuted] = useState(true)
    const { data: trendingData, isLoading: isTrendingLoading } = useGetTrendingQuery({
        media_type: 'movie',
        time_window: 'day',
        page: 1
    })

    const heroMovie = trendingData?.results?.[0] as any
    const heroTitle = (heroMovie as Movie)?.title || (heroMovie as TVShow)?.name || 'Featured Content'
    const heroImage = heroMovie?.backdrop_path || heroMovie?.poster_path

    const { data: videoData } = useGetVideosQuery(
        { category: heroMovie?.media_type === 'tv' ? 'tv' : 'movie', id: heroMovie?.id || 0 },
        { skip: !heroMovie?.id }
    )

    const trailer = videoData?.results?.find(
        vid => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
    )

    if (isTrendingLoading || !heroMovie) {
        return (
            <div className="relative h-[80vh] w-full overflow-hidden rounded-3xl bg-neutral-900 animate-pulse" />
        )
    }

    return (
        <div className="relative h-[80vh] w-full overflow-hidden rounded-3xl group">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                {trailer ? (
                    <div className="absolute inset-0 pointer-events-none scale-110">
                        <iframe
                            className="w-full h-full object-cover"
                            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${trailer.key}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1`}
                            allow="autoplay; encrypted-media"
                            title="Trailer"
                        />
                    </div>
                ) : (
                    <img
                        src={`https://image.tmdb.org/t/p/original${heroImage}`}
                        alt={heroTitle}
                        className="h-full w-full object-cover"
                    />
                )}

                {/* Overlays */}
                <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-16 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <div className="space-y-2">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-primary font-bold tracking-[0.2em] text-sm uppercase"
                        >
                            Trending Today
                        </motion.span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-glow-gold uppercase">
                            {heroTitle}
                        </h1>
                    </div>

                    <p className="text-lg md:text-xl text-white/90 max-w-2xl line-clamp-3 font-medium drop-shadow-md">
                        {heroMovie.overview}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                        <Button size="lg" className="h-14 px-8 text-lg bg-white text-black hover:bg-white/90 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                            <Play className="mr-2 h-6 w-6 fill-black" />
                            Watch Now
                        </Button>

                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg glass text-white border-white/20 hover:bg-white/10 rounded-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95">
                            <Plus className="mr-2 h-6 w-6" />
                            Add to List
                        </Button>

                        <Button
                            onClick={() => setIsMuted(!isMuted)}
                            size="icon"
                            variant="outline"
                            className="h-14 w-14 glass text-white border-white/20 hover:bg-white/10 rounded-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
                        >
                            {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
