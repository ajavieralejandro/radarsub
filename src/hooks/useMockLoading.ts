import { useEffect, useState } from 'react'

export const useMockLoading = (delayMs = 600): boolean => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoading(false), delayMs)

    return () => window.clearTimeout(timeoutId)
  }, [delayMs])

  return isLoading
}
