"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"

// -------------------------------------------------------------------
// TODO: wire up real auth
// Replace these stubs with your actual Supabase / auth provider calls:
//
//   async function verifyOtp(email: string, token: string): Promise<void>
//   async function resendOtp(email: string): Promise<void>
//
// Both should throw on failure so the error state below catches them.
// -------------------------------------------------------------------
async function verifyOtp(_email: string, _token: string): Promise<void> {
  // e.g. const { error } = await supabase.auth.verifyOtp({ email: _email, token: _token, type: "email" })
  // if (error) throw error
  throw new Error("verifyOtp not yet implemented")
}

async function resendOtp(_email: string): Promise<void> {
  // e.g. const { error } = await supabase.auth.signInWithOtp({ email: _email })
  // if (error) throw error
  throw new Error("resendOtp not yet implemented")
}
// -------------------------------------------------------------------

const CODE_LENGTH = 4

export default function VerifyPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  // email is passed as ?email=... from the previous step
  const email = searchParams.get("email") ?? ""

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""))
  const [error, setError] = useState<string | null>(null)
  const [resendMessage, setResendMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  function handleChange(index: number, value: string) {
    // Accept only single digits
    const digit = value.replace(/\D/g, "").slice(-1)
    const next = [...digits]
    next[index] = digit
    setDigits(next)
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH)
    if (!pasted) return
    e.preventDefault()
    const next = [...digits]
    pasted.split("").forEach((ch, i) => { next[i] = ch })
    setDigits(next)
    inputRefs.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const token = digits.join("")
    if (token.length < CODE_LENGTH) return
    setError(null)
    startTransition(async () => {
      try {
        await verifyOtp(email, token)
        router.push("/feed") // TODO: redirect to the right post-auth route
      } catch (err) {
        setError(err instanceof Error ? err.message : "Verification failed")
      }
    })
  }

  function handleResend() {
    setError(null)
    setResendMessage(null)
    startTransition(async () => {
      try {
        await resendOtp(email)
        setResendMessage("Code sent!")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to resend")
      }
    })
  }

  return (
    <div className="w-full max-w-sm px-6 py-10">
      {/* Progress bar — one step further than sign-in */}
      <div className="flex items-center gap-3 mb-12">
        <button
          onClick={() => router.back()}
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#9B7FD4" }}
          aria-label="Go back"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 4L6 9l5 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="relative flex-1 h-5 rounded-full bg-black">
          <div className="absolute left-0 top-0 h-5 w-24 rounded-full bg-yellow-300" />
        </div>
      </div>

      <h1 className="text-4xl font-bold text-black mb-3">Verification</h1>
      <p className="text-sm text-gray-600 mb-10">
        We have sent a code to{" "}
        <span className="font-bold text-black">{email || "your email"}</span>
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* OTP inputs */}
        <div className="flex gap-4 justify-start" onPaste={handlePaste}>
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-16 h-16 rounded-2xl bg-white border border-gray-200 text-center text-xl font-semibold text-black outline-none focus:ring-2 focus:ring-black/20"
            />
          ))}
        </div>

        {error && (
          <p className="text-sm text-red-500 -mt-4">{error}</p>
        )}
        {resendMessage && (
          <p className="text-sm text-green-600 -mt-4">{resendMessage}</p>
        )}

        <button
          type="submit"
          disabled={isPending || digits.join("").length < CODE_LENGTH}
          className="w-full rounded-full bg-black text-white text-base font-semibold py-3 hover:bg-black/80 transition-colors disabled:opacity-40"
        >
          {isPending ? "Verifying…" : "Continue"}
        </button>
      </form>

      <p className="text-sm text-gray-500 text-center mt-6">
        Didn't receive the code?{" "}
        <button
          onClick={handleResend}
          disabled={isPending}
          className="font-bold text-black hover:underline disabled:opacity-40"
        >
          Send again.
        </button>
      </p>

      <p className="text-center text-sm text-black mt-10">
        <Link href="/sign-up" className="underline underline-offset-2">
          Need an account?
        </Link>{" "}
        <Link href="/sign-up" className="font-bold underline underline-offset-2">
          Sign up
        </Link>
      </p>
    </div>
  )
}
