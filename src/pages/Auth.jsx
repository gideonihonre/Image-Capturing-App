import React, { useState, useEffect } from "react"
import { UserAuth } from "../context/AuthContext.jsx"
import { useNavigate } from "react-router-dom"

const Auth = () => {
  const [mode, setMode] = useState("Sign In")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const { session, signUpNewUser, signInUser } = UserAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (session) {
      navigate("/dashboard")
    }
  }, [session, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (mode === "Sign In") {
        const result = await signInUser(email, password)
        if (!result.success) throw new Error(result.error)
      } else {
        const result = await signUpNewUser(email, password)
        if (!result.success) throw new Error(result.error)
        setError("Check your email for confirmation link")
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen w-full flex items-center justify-center px-4 bg-gray-50">
      <div className="rounded-lg border border-gray-300 bg-white p-6 sm:p-8 shadow-md w-full max-w-sm sm:max-w-md md:max-w-lg">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center">
          Welcome
        </h2>
        <p className="text-sm sm:text-base text-center text-gray-600">
          Sign into your account or make a new one
        </p>

        {/* Mode Switch Buttons */}
        <div className="flex justify-center my-4">
          <div className="bg-gray-100 mx-1 w-full rounded-md overflow-hidden flex">
            <button
              onClick={() => setMode("Sign In")}
              className={`${
                mode === "Sign In" ? "bg-white shadow-sm" : "hover:bg-white"
              } rounded-md px-4 py-2 sm:py-3 m-1 flex-1 text-sm sm:text-base`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("Sign Up")}
              className={`${
                mode === "Sign Up" ? "bg-white shadow-sm" : "hover:bg-white"
              } rounded-md px-4 py-2 sm:py-3 m-1 flex-1 text-sm sm:text-base`}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div>
            <h3 className="text-left font-semibold text-sm sm:text-base">
              Email
            </h3>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 sm:p-3 rounded-md border border-gray-300 my-2 text-sm sm:text-base"
              required
            />

            <h3 className="text-left font-semibold text-sm sm:text-base">
              Password
            </h3>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 sm:p-3 rounded-md border border-gray-300 my-2 text-sm sm:text-base"
              required
            />
          </div>

          {/* Error Message */}
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full p-2 sm:p-3 my-2 rounded-md bg-black text-white font-semibold text-sm sm:text-base hover:bg-gray-900 transition-colors duration-200"
              disabled={loading}
            >
              {loading ? "Processing..." : mode}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Auth
