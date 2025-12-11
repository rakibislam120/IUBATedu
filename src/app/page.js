export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold mb-6 text-gray-800">
        Welcome to <span className="text-blue-600">EduLearn</span>
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl">
        Learn anything from anywhere with the best teachers in Bangladesh
      </p>
      <div className="space-x-6">
        <a href="/courses" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700">
          Browse All Courses
        </a>
        <a href="/teacher" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50">
          Become a Teacher
        </a>
      </div>
    </div>
  )
}