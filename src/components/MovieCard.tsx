'use client'

import React from 'react'
import { Movie, TVShow } from '@/store/interfaces/types'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { Star, Calendar } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/app/utils/objectUtils'
import { motion } from 'framer-motion'
import { Skeleton } from './ui/skeleton'

interface MovieCardProps {
  movie: Movie | TVShow
}

export function MovieCard({ movie }: MovieCardProps) {
  const getImageUrl = (path: string | null) => {
    if (!path) return '/placeholder-movie.jpg'
    return `https://image.tmdb.org/t/p/w500${path}`
  }

  const getTitle = (item: Movie | TVShow): string => {
    return 'title' in item ? item.title : item.name
  }

  const getReleaseDate = (item: Movie | TVShow): string => {
    return 'release_date' in item ? item.release_date : item.first_air_date
  }

  return (
    <Link href={`/movies/${movie.id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -10, zIndex: 10 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card className="group cursor-pointer relative overflow-hidden border-0 bg-transparent shadow-none">
          <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-card">
            <Image
              src={getImageUrl(movie?.poster_path)}
              alt={getTitle(movie)}
              fill
              className="object-cover transition-transform duration-500 will-change-transform"
              sizes="(max-width: 640px) 40vw, (max-width: 768px) 30vw, (max-width: 1024px) 20vw, 15vw"
            />

            {/* Liquid Glass Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

            {/* Rating Badge - Floating */}
            <div className="absolute top-2 right-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 delay-100">
              <Badge variant="secondary" className="glass flex items-center gap-1 text-xs border-white/20 text-white">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                {movie?.vote_average.toFixed(1)}
              </Badge>
            </div>
          </div>

          <CardContent className="p-3">
            {/* Title with Glow on Hover */}
            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors text-white/90 group-hover:text-glow-gold">
              {getTitle(movie)}
            </h3>

            <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(getReleaseDate(movie) as string)}</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  )
}
export function MovieCardSkeleton() {
  return (
    <div className="space-y-3">
      <Card className="border-0 bg-transparent shadow-none">
        <Skeleton className="aspect-[2/3] w-full rounded-xl bg-white/5" />
      </Card>
      <div className="px-3 space-y-2">
        <Skeleton className="h-4 w-3/4 bg-white/5" />
        <Skeleton className="h-3 w-1/2 bg-white/5" />
      </div>
    </div>
  )
}
