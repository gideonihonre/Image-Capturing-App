import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
// import ReactDOM from "react-dom/client"

import "./index.css"
import App from "./App.jsx"
import Auth from "./pages/Auth.jsx"
import ModelsPage from "./pages/ModelsPage.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { AuthContextProvider } from "./context/AuthContext.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        Component: Auth
      },
      {
        path: "/",
        element: <ProtectedRoute />,
        children: [
          { path: "dashboard", Component: Dashboard },
          { path: "models", Component: ModelsPage }
        ]
      }
    ]
  }
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <RouterProvider router={router} />,
    </AuthContextProvider>
  </StrictMode>
)
