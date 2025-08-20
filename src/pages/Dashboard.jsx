import React, { useEffect, useState } from "react"
import { UserAuth } from "../context/AuthContext.jsx"
import WebcamCapture from "../components/WebcamCapture.jsx"
import Button from "../components/Button.jsx"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const { session, signOut } = UserAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [capturedImage, setCapturedImage] = useState(null)

  const navigate = useNavigate()

  const handleGenerateModels = () => {
    if (!capturedImage) {
      alert("Please capture an image first!")
      return
    }

    setIsLoading(true) // show "Loading..."

    // simulate a short delay before navigating
    setTimeout(() => {
      navigate("/models", { state: { capturedImage } })
      setIsLoading(false) // reset when leaving (optional, since page will change)
    }, 1000)
  }

  useEffect(() => {
    if (!session) {
      navigate("/")
    }
  }, [session, navigate])

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <button
          onClick={signOut}
          className="px-4 py-2 sm:px-5 sm:py-2.5 bg-black text-white rounded-md text-sm sm:text-base hover:bg-gray-900 transition-colors duration-200"
        >
          Sign Out
        </button>
      </div>
      <p className="text-base sm:text-lg mb-6">
        Welcome to your dashboard,{" "}
        <span className="font-semibold">{session?.user?.email}</span>
      </p>
      <div className="bg-white rounded-full w-88 h-88 flex items-center justify-center mx-auto shadow-lg">
        <WebcamCapture onCapture={setCapturedImage} />
        <Button onClick={handleGenerateModels} disabled={isLoading}>
          {isLoading ? "Loading..." : "Generate Models"}
        </Button>
      </div>
    </div>
  )
}

export default Dashboard
