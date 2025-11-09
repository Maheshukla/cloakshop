"use client"

import React from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import { SettingsProvider } from '../context/SettingsContext'

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

  return (
    <ClerkProvider publishableKey={publishableKey}>
      <SettingsProvider>{children}</SettingsProvider>
    </ClerkProvider>
  )
}
