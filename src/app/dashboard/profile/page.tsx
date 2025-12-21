'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { User, Mail, Calendar, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'

export default function ProfilePage() {
    const { data: session, status } = useSession()

    if (status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

    if (!session && process.env.NODE_ENV === 'production') {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto px-4 py-8 max-w-4xl">
                <h1 className="text-5xl font-bold mb-8 text-glow-gold">Profile</h1>

                <div className="space-y-6">
                    {/* Profile Card */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-start gap-6">
                            {/* Profile Picture */}
                            <div className="relative">
                                {session?.user?.image ? (
                                    <img
                                        src={session.user.image}
                                        alt={session.user.name || 'User'}
                                        className="w-24 h-24 rounded-full border-2 border-primary/50"
                                    />
                                ) : (
                                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-yellow-600 flex items-center justify-center">
                                        <User className="w-12 h-12 text-black" />
                                    </div>
                                )}
                            </div>

                            {/* User Info */}
                            <div className="flex-1 space-y-4">
                                <div>
                                    <h2 className="text-3xl font-bold">{session?.user?.name || 'Guest User'}</h2>
                                    <p className="text-muted-foreground">MovieGasm Member</p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Mail className="w-4 h-4" />
                                        <span>{session?.user?.email || 'No email provided'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="w-4 h-4" />
                                        <span>Member since {new Date().getFullYear()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Account Actions */}
                    <div className="glass-card rounded-3xl p-8">
                        <h3 className="text-2xl font-bold mb-4">Account Settings</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                <div>
                                    <p className="font-semibold">Watchlist</p>
                                    <p className="text-sm text-muted-foreground">Manage your saved movies and series</p>
                                </div>
                                <Button variant="outline" className="glass">View</Button>
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                <div>
                                    <p className="font-semibold">Preferences</p>
                                    <p className="text-sm text-muted-foreground">Customize your viewing experience</p>
                                </div>
                                <Button variant="outline" className="glass">Edit</Button>
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                <div>
                                    <p className="font-semibold">Privacy</p>
                                    <p className="text-sm text-muted-foreground">Manage your privacy settings</p>
                                </div>
                                <Button variant="outline" className="glass">Manage</Button>
                            </div>
                        </div>
                    </div>

                    {/* Sign Out */}
                    <div className="glass-card rounded-3xl p-8">
                        <Button
                            onClick={() => signOut({ callbackUrl: '/' })}
                            variant="destructive"
                            size="lg"
                            className="w-full"
                        >
                            <LogOut className="mr-2 h-5 w-5" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}
