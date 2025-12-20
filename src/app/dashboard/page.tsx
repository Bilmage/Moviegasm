import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { MovieList } from '@/components/MovieList'
import { SearchBar } from '@/components/SearchBar'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await import('next/headers').then(h => h.headers()),
  })

  if (!session) {
    redirect('/auth/signin')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">MovieGasm</h1>
              <p className="text-muted-foreground">
                Welcome back, {session?.user?.name || 'Developer'}!
              </p>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Movies</TabsTrigger>
            <TabsTrigger value="search">Search</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-8">
            <MovieList type="popular" title="Popular Movies" />
            <MovieList type="top_rated" title="Top Rated Movies" />
            <MovieList type="upcoming" title="Upcoming Movies" />
          </TabsContent>

          <TabsContent value="search">
            <SearchBar />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
