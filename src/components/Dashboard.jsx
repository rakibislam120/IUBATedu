'use client'
import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function Dashboard() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('full_name, role, email')
          .eq('id', user.id)
          .single()
        setProfile(data)
      }
    }
    loadProfile()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-10">
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur rounded-3xl shadow-2xl p-16 text-center">
        <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to EduLearn
        </h1>

        {profile ? (
          <>
            <p className="text-4xl font-bold mb-4">Hello, {profile.full_name}</p>
            <p className="text-2xl text-gray-700 mb-10">
              Your role: <span className="text-3xl font-bold text-blue-600">{profile.role.toUpperCase()}</span>
            </p>
            <p className="text-3xl text-green-600 font-bold animate-pulse">
              সবকিছু ১০০% কাজ করছে!
            </p>
          </>
        ) : (
          <p className="text-2xl text-gray-600">Loading your profile...</p>
        )}
      </div>
    </div>
  )
}