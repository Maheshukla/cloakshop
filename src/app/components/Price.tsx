"use client"

import React from 'react'
import { useSettings } from '../context/SettingsContext'

export default function Price({ value }: { value: number }) {
  const { formatPrice } = useSettings()
  return <>{formatPrice(value)}</>
}
