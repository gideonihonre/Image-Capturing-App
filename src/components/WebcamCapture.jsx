import React, { useRef, useState } from "react"
import Button from "./Button"

const WebcamCapture = ({ onCapture }) => {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [mediaStream, setMediaStream] = useState(null)
  const [capturedImage, setCapturedImage] = useState(null)
  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setMediaStream(stream)
    } catch (error) {
      console.error("Error accessing webcam", error)
    }
  }

  const stopWebcam = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop())
      setMediaStream(null)
    }
  }

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext("2d")

      if (context && video.videoWidth && video.videoHeight) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0, canvas.width, canvas.height)
        const imageDataUrl = canvas.toDataURL("image/jpeg")

        setCapturedImage(imageDataUrl)
        onCapture?.(imageDataUrl)
        stopWebcam()
      }
    }
  }

  const resetState = () => {
    stopWebcam()
    setCapturedImage(null)
    onCapture?.(null)
  }

  return (
    <div
      className="
       relative w-[300px] h-[300px]  bg-black 
        rounded-full overflow-hidden 
      "
    >
      {capturedImage ? (
        <>
          <img
            src={capturedImage}
            alt="Captured"
            className="w-full h-full object-cover rounded-full"
          />
          <Button onClick={resetState}>Retake</Button>
        </>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover rounded-full"
          />
          <canvas ref={canvasRef} className="hidden" />
          {!mediaStream ? (
            <Button onClick={startWebcam}>Start</Button>
          ) : (
            <Button onClick={captureImage}>Capture</Button>
          )}
        </>
      )}
    </div>
  )
}

export default WebcamCapture
