import { Outlet, Navigate } from "react-router-dom"
import { UserAuth } from "../context/AuthContext.jsx"

const ProtectedRoute = () => {
  const { session } = UserAuth()
  console.log("ProtectedRoute session:", session)
  if (!session) {
    return <Navigate to="/" />
  }

  return <Outlet />
}

export default ProtectedRoute
