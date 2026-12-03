import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-500 text-2xl p-4 text-white">
        <h1 className="text-xl font-bold">RentEasy - Property Rental Management</h1>
        <div className="flex space-x-4">
            <Link to="/register" className="mt-3 p-4">Register</Link>
            <Link to="/login" className="mt-3 p-4">Login</Link>
        </div>
    </nav>
  )
}

export default Navbar