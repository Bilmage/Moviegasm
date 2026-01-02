'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { StepAccount } from './onboarding/StepAccount'
import { StepBasicInfo } from './onboarding/StepBasicInfo'
import { StepPreferences } from './onboarding/StepPreferences'
import { StepAdvanced } from './onboarding/StepAdvanced'
import { OnboardingData } from './onboarding/types'

const steps = [
    { id: 'account', title: 'Account' },
    { id: 'profile', title: 'Profile' },
    { id: 'interests', title: 'Interests' },
    { id: 'setup', title: 'Final Setup' },
]

export function OnboardingForm({ onBackToLogin }: { onBackToLogin: () => void }) {
    const [currentStep, setCurrentStep] = useState(0)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [formData, setFormData] = useState<OnboardingData>({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        dob: '',
        location: '',
        genres: [],
        language: 'English',
        platforms: [],
    })

    const updateFormData = (data: Partial<OnboardingData>) => {
        setFormData((prev) => ({ ...prev, ...data }))
        // Clear errors when user types
        if (Object.keys(errors).length > 0) {
            setErrors({})
        }
    }

    const validateStep = (step: number): boolean => {
        const newErrors: Record<string, string> = {}

        if (step === 0) {
            if (!formData.email) newErrors.email = 'Email is required'
            else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'

            if (!formData.password) newErrors.password = 'Password is required'
            else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'

            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match'
            }
        } else if (step === 1) {
            if (!formData.name) newErrors.name = 'Full name is required'
            if (!formData.dob) newErrors.dob = 'Date of birth is required'
            if (!formData.location) newErrors.location = 'Location is required'
        } else if (step === 2) {
            if (formData.genres.length < 3) {
                newErrors.genres = 'Select at least 3 genres to continue'
            }
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const nextStep = () => {
        if (validateStep(currentStep)) {
            if (currentStep < steps.length - 1) {
                setCurrentStep((prev) => prev + 1)
            } else {
                handleFinalSubmit()
            }
        }
    }

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1)
            setErrors({})
        } else {
            onBackToLogin()
        }
    }

    const handleFinalSubmit = () => {
        console.log('Final Onboarding Data:', formData)
        // This will be connected to the NestJS backend
        alert('Registration Successful! (Mock)')
    }

    return (
        <Card className="w-full max-w-xl mx-auto glass-card border-white/10 overflow-hidden">
            <div className="p-1 bg-gradient-to-r from-primary/50 via-yellow-600/50 to-primary/50" />
            <CardContent className="p-8">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between mb-2">
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                className={`flex flex-col items-center transition-colors duration-300 ${index <= currentStep ? 'text-primary' : 'text-white/20'
                                    }`}
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 mb-1 transition-all duration-300 ${index < currentStep
                                        ? 'bg-primary border-primary text-black'
                                        : index === currentStep
                                            ? 'border-primary text-primary'
                                            : 'border-white/10 text-white/20'
                                        }`}
                                >
                                    {index < currentStep ? (
                                        <Check className="w-5 h-5" />
                                    ) : (
                                        <span className="text-sm font-bold">{index + 1}</span>
                                    )}
                                </div>
                                <span className="text-[10px] uppercase tracking-wider font-bold hidden sm:block">
                                    {step.title}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: '0%' }}
                            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                {/* Step Content */}
                <div className="min-h-[300px] flex flex-col">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex-1"
                        >
                            {currentStep === 0 && (
                                <StepAccount data={formData} updateData={updateFormData} errors={errors} />
                            )}
                            {currentStep === 1 && (
                                <StepBasicInfo data={formData} updateData={updateFormData} errors={errors} />
                            )}
                            {currentStep === 2 && (
                                <StepPreferences data={formData} updateData={updateFormData} errors={errors} />
                            )}
                            {currentStep === 3 && (
                                <StepAdvanced data={formData} updateData={updateFormData} errors={errors} />
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                        <Button
                            variant="ghost"
                            onClick={prevStep}
                            className="text-white/60 hover:text-white hover:bg-white/5"
                        >
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            {currentStep === 0 ? 'Back to Login' : 'Previous'}
                        </Button>
                        <Button
                            onClick={nextStep}
                            className="bg-primary text-black hover:bg-primary/90 font-bold px-8 shadow-[0_0_15px_rgba(234,67,53,0.3)]"
                        >
                            {currentStep === steps.length - 1 ? 'Finish Setup' : 'Continue'}
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
