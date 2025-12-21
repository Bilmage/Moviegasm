'use client'

import {Sidebar} from '@/components/Sidebar'

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <div className="flex-1 pl-20 transition-all duration-300">
                {children}
            </div>
        </div>
    )
}
