'use client'
import { supabase } from '@/lib/supabase'
import { useState } from 'react'
import { toast, Toaster } from 'sonner'
import Link from 'next/link'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: 'http://localhost:3000'
      }
    })

    setLoading(false)

    if (error) {
      toast.error(error.message)
    } else if (data.user && !data.user.confirmed_at) {
      toast.success('Check your email! Confirmation link sent ')
    } else {
      toast.success('Account created! Logging you in...')
      window.location.href = '/dashboard'
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center px-4">
        <div className="backdrop-blur-xl bg-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Join EduLearn</h1>
            <p className="text-white/80">Create your account in seconds</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-6 py-4 bg-white/20 border border-white/40 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 bg-white/20 border border-white/40 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition"
              required
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-white/20 border border-white/40 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-purple-600 font-bold py-4 rounded-xl hover:bg-gray-100 transition transform hover:scale-105 disabled:opacity-70"
            >
              {loading ? 'Creating Account...' : 'Create Free Account'}
            </button>
          </form>

          <p className="text-center mt-8 text-white/90">
            Already have an account?{' '}
            <Link href="/login" className="font-bold underline hover:text-white">
              Login Here
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="top-center" richColors closeButton />
    </>
  )
}