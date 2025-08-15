import React, { useEffect } from "react"
import { UserAuth } from "../context/AuthContext.jsx"
import WebcamCapture from "../components/WebcamCapture.jsx"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const { session, signOut } = UserAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!session) {
      navigate("/")
    }
  }, [session, navigate])

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <button
          onClick={signOut}
          className="px-4 py-2 sm:px-5 sm:py-2.5 bg-black text-white rounded-md text-sm sm:text-base hover:bg-gray-900 transition-colors duration-200"
        >
          Sign Out
        </button>
      </div>

      {/* Welcome Text */}
      <p className="text-base sm:text-lg mb-6">
        Welcome to your dashboard,{" "}
        <span className="font-semibold">{session?.user?.email}</span>
      </p>

      {/* Webcam Capture Section */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 w-full max-w-md mx-auto">
        <WebcamCapture />
      </div>
    </div>
  )
}

export default Dashboard
