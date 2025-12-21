'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Play, Plus, Share2 } from 'lucide-react'
import { Button } from './ui/button'
import { useGetTrendingQuery } from '@/store/api/tmdbApi'
import { Skeleton } from './ui/skeleton'

export function DiscoveryFeed() {
    const [page, setPage] = useState(1)
    const { data, isLoading, isFetching, error } = useGetTrendingQuery({
        media_type: 'all',
        time_window: 'week',
        page: page
    })

    const clips = data?.results || []

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
        if (scrollHeight - scrollTop <= clientHeight + 100 && !isFetching && data?.total_pages && page < data.total_pages) {
            setPage(prev => prev + 1)
        }
    }

    if (error) return <div className="text-white text-center p-8">Failed to load feed</div>

    return (
        <div
            onScroll={handleScroll}
            className="h-[80vh] w-full max-w-md mx-auto overflow-y-scroll snap-y snap-mandatory scrollbar-hide rounded-3xl border border-white/10 bg-black relative"
        >
            {isLoading && page === 1 ? (
                <div className="h-full w-full flex flex-col gap-4 p-4">
                    <Skeleton className="h-full w-full rounded-2xl bg-white/5" />
                </div>
            ) : (
                <>
                    {clips.map((clip) => {
                        const title = 'title' in clip ? clip.title : clip.name
                        const image = clip.backdrop_path || clip.poster_path
                        return (
                            <div key={clip.id} className="relative h-full w-full snap-start shrink-0">
                                {/* Background Visual */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w780${image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90" />
                                </div>

                                {/* Interaction Overlay */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">

                                    {/* Right Side Actions */}
                                    <div className="absolute right-4 bottom-24 flex flex-col gap-6 items-center">
                                        <ActionIcon icon={Heart} label="Like" />
                                        <ActionIcon icon={MessageCircle} label="Discuss" />
                                        <ActionIcon icon={Share2} label="Share" />
                                        <ActionIcon icon={Plus} label="Watchlist" />
                                    </div>

                                    {/* Bottom Info */}
                                    <div className="space-y-4 pr-16 pb-4">
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            className="space-y-2"
                                        >
                                            <h3 className="text-2xl font-bold text-shadow-lg leading-tight">
                                                {title}
                                            </h3>
                                            <p className="text-sm text-white/80 line-clamp-2">
                                                {clip.overview}
                                            </p>
                                        </motion.div>

                                        <Button className="w-full bg-white text-black hover:bg-white/90 rounded-full h-12 font-semibold">
                                            <Play className="mr-2 h-5 w-5 fill-black" />
                                            Watch Now
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    {isFetching && (
                        <div className="h-20 w-full flex items-center justify-center bg-black/50 backdrop-blur-sm">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

function ActionIcon({ icon: Icon, label }: Readonly<{ icon: React.ElementType, label: string }>) {
    return (
        <div className="flex flex-col items-center gap-1">
            <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full glass hover:bg-white/20 text-white">
                <Icon className="h-6 w-6" />
            </Button>
            <span className="text-[10px] font-medium text-white/80 shado">{label}</span>
        </div>
    )
}
