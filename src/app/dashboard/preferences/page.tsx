'use client'

import { Settings as SettingsIcon, Bell, Lock, Palette, Globe, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="space-y-2 mb-8">
                    <h1 className="text-5xl font-bold text-glow-gold">Settings</h1>
                    <p className="text-lg text-muted-foreground">Customize your MovieGasm experience</p>
                </div>

                <div className="space-y-6">
                    {/* Appearance */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <Palette className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Appearance</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Theme</p>
                                    <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
                                </div>
                                <Button variant="outline" className="glass">Dark</Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Accent Color</p>
                                    <p className="text-sm text-muted-foreground">Customize your accent color</p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-yellow-600 border-2 border-white/20"></div>
                            </div>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <Bell className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Notifications</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">New Releases</p>
                                    <p className="text-sm text-muted-foreground">Get notified about new movies and series</p>
                                </div>
                                <Button variant="outline" className="glass">On</Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Recommendations</p>
                                    <p className="text-sm text-muted-foreground">Personalized content suggestions</p>
                                </div>
                                <Button variant="outline" className="glass">On</Button>
                            </div>
                        </div>
                    </div>

                    {/* Privacy & Security */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <Lock className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Privacy & Security</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Watch History</p>
                                    <p className="text-sm text-muted-foreground">Save your viewing history</p>
                                </div>
                                <Button variant="outline" className="glass">Manage</Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Data & Privacy</p>
                                    <p className="text-sm text-muted-foreground">Control your data preferences</p>
                                </div>
                                <Button variant="outline" className="glass">View</Button>
                            </div>
                        </div>
                    </div>

                    {/* Language & Region */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <Globe className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Language & Region</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Display Language</p>
                                    <p className="text-sm text-muted-foreground">Choose your preferred language</p>
                                </div>
                                <Button variant="outline" className="glass">English</Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                <div>
                                    <p className="font-semibold">Content Region</p>
                                    <p className="text-sm text-muted-foreground">Set your content preferences</p>
                                </div>
                                <Button variant="outline" className="glass">Global</Button>
                            </div>
                        </div>
                    </div>

                    {/* Help & Support */}
                    <div className="glass-card rounded-3xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <HelpCircle className="w-6 h-6 text-primary" />
                            <h2 className="text-2xl font-bold">Help & Support</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                                <div>
                                    <p className="font-semibold">Help Center</p>
                                    <p className="text-sm text-muted-foreground">Find answers to common questions</p>
                                </div>
                                <Button variant="outline" className="glass">Visit</Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                                <div>
                                    <p className="font-semibold">Contact Support</p>
                                    <p className="text-sm text-muted-foreground">Get help from our team</p>
                                </div>
                                <Button variant="outline" className="glass">Contact</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
