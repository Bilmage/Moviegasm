'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { useMultiSearchQuery } from '@/store/api/tmdbApi'
import { Movie } from '@/store/interfaces/types'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Mic, MicOff, Search, X } from 'lucide-react'
import { MovieCard, MovieCardSkeleton } from './MovieCard'
import { Badge } from './ui/badge'

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [isListening, setIsListening] = useState(false)

  // Predictive Search: Debounce the search query
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        setSearchQuery(query.trim())
        setPage(1)
      } else {
        setSearchQuery('')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [query])

  const { data, error, isLoading, isFetching } = useMultiSearchQuery(
    { query: searchQuery, page },
    { skip: !searchQuery }
  )

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setSearchQuery(query.trim())
      setPage(1)
    }
  }, [query])

  const clearSearch = () => {
    setQuery('')
    setSearchQuery('')
    setPage(1)
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' })
  };

  // Voice Search Implementation
  const toggleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in globalThis) && !('SpeechRecognition' in globalThis)) {
      alert('Voice search is not supported in this browser.')
      return
    }

    const SpeechRecognition = (globalThis as unknown as { SpeechRecognition: { new(): unknown }; webkitSpeechRecognition: { new(): unknown } }).SpeechRecognition || (globalThis as unknown as { SpeechRecognition: { new(): unknown }; webkitSpeechRecognition: { new(): unknown } }).webkitSpeechRecognition
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as { new(): unknown })() as any

    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    if (isListening) {
      setIsListening(false)
      return
    }

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => {
      const transcript = event.results[0][0].transcript
      setQuery(transcript)
      setIsListening(false)
    }

    recognition.onerror = (event: { error: string }) => {
      console.error('Speech recognition error:', event.error)
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for movies, TV shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 pr-20"
          />
          <div className="absolute right-1 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={toggleVoiceSearch}
              className={`h-8 w-8 p-0 ${isListening ? 'text-primary animate-pulse' : 'text-muted-foreground'}`}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        <Button type="submit" disabled={!query.trim()}>
          Search
        </Button>
      </form>

      {/* Search Results */}
      {searchQuery && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white/90">
              Search Results for &ldquo;{searchQuery}&rdquo;
            </h2>
            {data && (
              <Badge variant="outline" className="border-white/20 text-white/60">
                {data.total_results} results
              </Badge>
            )}
          </div>

          {!!error && (
            <div className="text-center py-8">
              <p className="text-red-500">Failed to search. Please try again.</p>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {Array.from({ length: 10 }).map((_, index) => (
                <MovieCardSkeleton key={index} />
              ))}
            </div>
          ) : data && data.results.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {data.results
                  .filter((item) => item.poster_path)
                  .map((item) => (
                    <MovieCard key={item.id} movie={item as Movie} />
                  ))}
              </div>

              {/* Pagination */}
              {data.total_pages > 1 && (
                <div className="flex items-center justify-center space-x-4 pt-8">
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1 || isFetching}
                    className="border-white/10 hover:bg-white/5"
                  >
                    Previous
                  </Button>

                  <span className="text-sm text-muted-foreground">
                    Page {page} of {data.total_pages}
                  </span>

                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === data.total_pages || isFetching}
                    className="border-white/10 hover:bg-white/5"
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : searchQuery && !isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No results found for &ldquo;{searchQuery}&rdquo;</p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
