import { useCallback, useState } from 'react'

export const useOtpSimulator = () => {
  const [otp, setOtp] = useState<string>('')
  const [expiry, setExpiry] = useState<number | null>(null)

  const sendOtp = useCallback(() => {
    const generated = Math.floor(100000 + Math.random() * 899999).toString()
    setOtp(generated)
    setExpiry(Date.now() + 2 * 60 * 1000)
    return generated
  }, [])

  const verifyOtp = useCallback((value: string) => {
    if (!expiry || Date.now() > expiry) return false
    return value === otp
  }, [expiry, otp])

  const isExpired = expiry !== null && Date.now() > expiry

  return { sendOtp, verifyOtp, isExpired, expiry }
}
