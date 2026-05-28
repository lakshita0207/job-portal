import { useEffect, useState } from "react"
import { getJobs } from "../api"

const JobList = () => {
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    getJobs().then((res) => setJobs(res.data))
  }, [])

  const filtered = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">Browse Jobs</h1>

      <div className="max-w-2xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search jobs..."
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6">
        {filtered.length === 0 && (
          <p className="text-center text-gray-500">No jobs found!</p>
        )}
        {filtered.map((job) => (
          <div key={job._id} className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center hover:shadow-lg transition">
            <div>
              <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
              <p className="text-gray-500">{job.company} • {job.location}</p>
              <p className="text-gray-400 text-sm mt-1">{job.description}</p>
              <div className="flex gap-3 mt-2">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">{job.type}</span>
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">{job.salary}</span>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default JobList