import './globals.css'
import Navbar from '@/components/Navbar'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'EduLearn - Online Learning Platform',
  description: 'Learn from the best teachers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <Navbar />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  )
}