const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Find Your Dream Job</h1>
        <p className="text-xl mb-8">Thousands of jobs waiting for you!</p>
        <a href="/jobs" className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-100 transition">
          Browse Jobs
        </a>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto py-16 px-6 text-center">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-4xl font-bold text-blue-600">500+</h2>
          <p className="text-gray-500 mt-2">Jobs Posted</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-4xl font-bold text-blue-600">200+</h2>
          <p className="text-gray-500 mt-2">Companies</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-4xl font-bold text-blue-600">1000+</h2>
          <p className="text-gray-500 mt-2">Job Seekers</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Are You a Recruiter?</h2>
        <p className="text-gray-500 mb-6">Post jobs and find the best talent!</p>
        <a href="/register" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          Post a Job
        </a>
      </div>
    </div>
  )
}

export default Home