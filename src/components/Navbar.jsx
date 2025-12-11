'use client'
import { supabase } from '@/lib/supabase'
import { LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // পেজ লোড হওয়ার সাথে সাথে ইউজার নিয়ে আসবে
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }
    getUser()

    // যদি লগইন/লগআউট হয় তাহলে আপডেট হবে
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <nav className="bg-white border-b px-6 py-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="text-3xl font-bold text-blue-600">EduLearn</a>

        {user ? (
          <div className="flex items-center gap-8">
            <a href="/dashboard" className="text-lg font-bold text-blue-600">
              Dashboard
            </a>
            <span className="text-gray-700 font-medium">{user.email}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-red-600 transition"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        ) : (
          <div className="space-x-6">
            <a href="/login" className="text-blue-600 font-semibold text-lg">Login</a>
            <a href="/register" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700">
              Register
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}