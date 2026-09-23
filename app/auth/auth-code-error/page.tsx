import Link from "next/link"

export default function AuthCodeError() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F5F0E0" }}>
      <div className="w-full max-w-sm px-6 py-10 text-center">
        <h1 className="text-4xl font-bold text-black mb-4">Sign-in failed</h1>
        <p className="text-base text-black/70 mb-8">
          Something went wrong confirming your sign-in. The link may have expired or already been used.
        </p>

        <Link
          href="/sign-in"
          className="inline-block w-full rounded-full bg-black text-white text-base font-semibold py-3 hover:bg-black/80 transition-colors"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
