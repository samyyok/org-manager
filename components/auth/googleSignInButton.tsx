// components/GoogleSignInButton.tsx
'use client'

import { createClient } from '@/lib/supabase/client'

export default function GoogleSignInButton() {
  const supabase = createClient()

  const signInWithGoogle = async () => {

    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${location.origin}/confirm?next=/feed`, 
        },
      })

    if (error) {
      console.error('Error signing in with Google:', error.message)
    }
  }

  return (
    <button onClick={signInWithGoogle}>
      Continue with Google
    </button>
  )
}