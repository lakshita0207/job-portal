import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold">
        Job Portal
      </Link>

      {/* Links */}
      <div className="flex gap-4">
        <Link to="/jobs" className="hover:text-blue-200 transition">
          Browse Jobs
        </Link>
        <Link to="/login" className="bg-white text-blue-600 px-4 py-1 rounded-full font-semibold hover:bg-blue-100 transition">
          Login
        </Link>
        <Link to="/register" className="bg-yellow-400 text-black px-4 py-1 rounded-full font-semibold hover:bg-yellow-300 transition">
          Register
        </Link>
      </div>

    </nav>
  )
}

export default Navbar