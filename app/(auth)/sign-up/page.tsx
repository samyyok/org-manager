"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {useRouter} from "next/navigation"


export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const router = useRouter(); 

  const supabase = createClient();


  async function handleSubmit(){
    setError("");
    if (password !== confirm){
      setError("passwords need to be matching.") 
      return;
    }

    const {error} = await supabase.auth.signUp({email,
      password,
      /*options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/confirm?next=/sign-in`
    }*/
  });
    

    if(error){
      setError(error.message);
    } else{
      router.push('/wait')
    }

    


  }


  return (
    <div className="w-full max-w-sm px-6 py-10">
      {/* Progress bar */}
      <div className="relative w-full h-5 rounded-full bg-black mb-12">
        <div className="absolute left-0 top-0 h-5 w-12 rounded-full bg-yellow-300" />
      </div>

      <h1 className="text-4xl font-bold text-black mb-8">Create Account</h1>

      <form className="flex flex-col gap-5" 
      onSubmit={(e)=>{
        e.preventDefault();
        handleSubmit();
        }}>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-black">E-mail address</label>
          <input
            type="email"
            placeholder="email"
            onChange={(event) => {setEmail(event.target.value)}}
            className="w-full rounded-full px-5 py-3 bg-white border border-gray-200 text-sm text-gray-400 outline-none focus:ring-2 focus:ring-black/10"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-black">Enter password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="password"
              onChange={(event) => {setPassword(event.target.value)}}
              className="w-full rounded-full px-5 py-3 pr-12 bg-white border border-gray-200 text-sm text-gray-400 outline-none focus:ring-2 focus:ring-black/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-black">Confirm password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="password"
              onChange={(event) => {setConfirm(event.target.value)}}
              className="w-full rounded-full px-5 py-3 pr-12 bg-white border border-gray-200 text-sm text-gray-400 outline-none focus:ring-2 focus:ring-black/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-500 px-2">{error}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-black text-white text-base font-semibold py-3 hover:bg-black/80 transition-colors"
        >
          Sign up
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-sm text-black">or</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 rounded-full bg-white border border-gray-200 py-3 text-sm font-medium text-black hover:bg-gray-50 transition-colors"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 rounded-full bg-white border border-gray-200 py-3 text-sm font-medium text-black hover:bg-gray-50 transition-colors"
        >
          <AppleIcon />
          Continue with Apple
        </button>
      </div>

    </div>
  )
}

function GoogleIcon() {
  return (
    <img src="/logos/google_logo.svg" alt="Google" width={18} height={18} />
  )
}

function AppleIcon() {
  return (
    <img src="/logos/apple_logo.svg" alt="Google" width={18} height={18} />
  )
}
