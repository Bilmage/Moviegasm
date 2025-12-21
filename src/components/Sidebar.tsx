'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Compass, Film, Tv, User, Search, LogOut, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { signOut } from 'next-auth/react'

const navItems = [
    { icon: Search, label: 'Search', href: '/dashboard/search' },
    { icon: Home, label: 'Home', href: '/dashboard' },
    { icon: Compass, label: 'Discovery', href: '/dashboard/discovery' },
    { icon: Film, label: 'Movies', href: '/dashboard/movies' },
    { icon: Tv, label: 'Series', href: '/dashboard/series' },
    { icon: Settings, label: 'Settings', href: '/dashboard/preferences', id: 'nav-settings' },
    { icon: User, label: 'Profile', href: '/dashboard/profile' },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="fixed left-0 top-0 z-50 flex h-screen w-20 flex-col items-center justify-between border-r border-white/5 py-8 glass-card">
            <div className="flex flex-col items-center gap-8">
                {/* Logo/Brand Icon */}
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-yellow-600 shadow-[0_0_15px_rgba(212,175,55,0.5)]" />

                <nav className="flex flex-col gap-6">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.label} href={item.href} className="relative group flex flex-col items-center gap-1">
                                <div className={cn(
                                    "p-3 rounded-2xl transition-all duration-300",
                                    isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                                )}>
                                    <item.icon className="h-6 w-6" />
                                </div>

                                {isActive && (
                                    <motion.div
                                        layoutId="active-nav-indicator"
                                        className="absolute left-[-20px] top-1/2 -translate-y-1/2 h-8 w-1 bg-primary rounded-r-full shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                                    />
                                )}

                                <span className="absolute left-14 top-1/2 -translate-y-1/2 min-w-max px-2 py-1 rounded-md bg-black/90 text-xs font-medium text-white opacity-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 z-50">
                                    {item.label}
                                </span>
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="flex flex-col gap-4">
                <Link
                    href="/dashboard/preferences"
                    className="p-3 text-muted-foreground hover:text-primary transition-colors"
                    title="Settings"
                >
                    <Settings className="h-5 w-5" />
                </Link>
                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="p-3 text-muted-foreground hover:text-red-500 transition-colors"
                    title="Sign Out"
                >
                    <LogOut className="h-5 w-5" />
                </button>
            </div>
        </aside>
    )
}
