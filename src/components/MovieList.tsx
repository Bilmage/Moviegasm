'use client'

import React, { useState } from 'react'
import { useGetMoviesListQuery, useGetTvListQuery } from '@/store/api/tmdbApi'
import { MovieCard, MovieCardSkeleton } from './MovieCard'
import { Button } from './ui/button'

import { movieType, tvType } from '@/store/interfaces/constants'

interface MovieListProps {
  type?: keyof typeof movieType | keyof typeof tvType
  category?: 'movie' | 'tv'
  title?: string
}

export function MovieList({
  type = 'popular',
  category = 'movie',
  title = 'Popular Movies'
}: Readonly<MovieListProps>) {
  const [page, setPage] = useState(1)

  // Use the appropriate query hook based on category
  const movieQuery = useGetMoviesListQuery({ type: type as keyof typeof movieType, page }, { skip: category !== 'movie' })
  const tvQuery = useGetTvListQuery({ type: type as keyof typeof tvType, page }, { skip: category !== 'tv' })

  const { data, error, isLoading, isFetching } = category === 'movie' ? movieQuery : tvQuery;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Smooth scroll back to the start of the list
    const container = document.getElementById(`list-${title.replaceAll(/\s+/g, '-').toLowerCase()}`);
    if (container) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">Failed to load movies. Please try again.</p>
        <Button
          onClick={() => globalThis.location.reload()}
          className="mt-4"
        >
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl md:text-2xl font-semibold text-white/90 border-l-4 border-primary pl-3">
          {title}
        </h2>
        <div className="flex items-center gap-4">
          {isFetching && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
          )}
          <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/10">
            <Button
              variant="ghost"
              size="sm"
              disabled={page === 1 || isFetching}
              onClick={() => handlePageChange(page - 1)}
              className="h-8 px-2 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30"
            >
              Prev
            </Button>
            <div className="px-3 text-xs font-medium text-white/50 border-x border-white/10">
              Page {page}
            </div>
            <Button
              variant="ghost"
              size="sm"
              disabled={!data?.total_pages || page >= data.total_pages || isFetching}
              onClick={() => handlePageChange(page + 1)}
              className="h-8 px-2 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-30"
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto pb-8 pt-4 px-2 scrollbar-none mask-fade-right">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="min-w-[160px] md:min-w-[200px]">
              <MovieCardSkeleton />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative group">
          {/* Horizontal Scroll Container */}
          <div
            id={`list-${title.replaceAll(/\s+/g, '-').toLowerCase()}`}
            className="flex gap-4 overflow-x-auto pb-8 pt-4 px-2 scrollbar-none snap-x snap-mandatory mask-fade-right"
          >
            {data?.results.map((movie) => (
              <div key={movie.id} className="min-w-[160px] md:min-w-[200px] snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>

          {/* Fade Gradients for Scroll Indication */}
          <div className="absolute right-0 top-0 bottom-8 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
      )}
    </div>
  )
}