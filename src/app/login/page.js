'use client'
import { supabase } from '@/lib/supabase'
import { useState } from 'react'
import { toast, Toaster } from 'sonner'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    setLoading(false)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Welcome back to EduLearn! ')
      setTimeout(() => {
        window.location.href = '/dashboard'
      }, 1000)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center px-4">
        <div className="backdrop-blur-xl bg-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-white/80">Login to continue learning</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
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
              placeholder="Password"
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
              {loading ? 'Logging in...' : 'Login to EduLearn'}
            </button>
          </form>

          <p className="text-center mt-8 text-white/90">
            Don't have an account?{' '}
            <Link href="/register" className="font-bold underline hover:text-white">
              Register Now
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="top-center" richColors />
    </>
  )
}