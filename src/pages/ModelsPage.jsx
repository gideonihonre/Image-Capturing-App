import { useEffect, useState } from "react"
import { UserAuth } from "../context/AuthContext.jsx"
import axios from "axios"
import { useLocation } from "react-router"
import Button from "../components/Button.jsx"
const ModelsPage = () => {
  const [images, setImages] = useState([])
  const location = useLocation()
  const capturedImage = location.state?.capturedImage

  const avatarCount = 12

  useEffect(() => {
    const fetchAvatars = async () => {
      try {
        const urls = Array.from(
          { length: avatarCount },
          (_, i) => `https://avatar.iran.liara.run/public/${i + 1}`
        )

        const responses = await Promise.all(
          urls.map((url) => axios.get(url, { responseType: "blob" }))
        )

        const imageUrls = responses.map((res) => URL.createObjectURL(res.data))

        setImages(imageUrls)
      } catch (error) {
        console.error("Error fetching avatars:", error)
      }
    }

    fetchAvatars()
  }, [])

  return (
    <div className="flex flex-col items-center">
      <div className="">
        {capturedImage ? (
          <img
            src={capturedImage}
            alt="Captured"
            className="w-80 h-80 mt-3 bg-blue-500 rounded-full shadow-md"
          />
        ) : (
          <p>No image was captured.</p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-4 p-4 w-60 h-60">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Avatar ${idx + 1}`}
            className="rounded-full w-full h-auto hover:bg-gray-300 hover:brightness-50"
          />
        ))}
      </div>
    </div>
  )
}

export default ModelsPage
