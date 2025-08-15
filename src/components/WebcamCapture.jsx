import React, { useRef, useState } from "react"
import styled from "styled-components"

const WebcamContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  background: #000;
  border-radius: 12px;
  overflow: hidden;

  @media (max-width: 640px) {
    max-width: 100%;
    border-radius: 0;
    height: 300px; /* Reduced height for mobile but leaves room for button */
  }
`

const WebcamVideo = styled.video`
  width: 100%;
  height: auto;
  display: block;
  background: #000;

  @media (max-width: 640px) {
    height: 100%;
    object-fit: cover;
  }
`

const PreviewImg = styled.img`
  width: 100%;
  display: block;

  @media (max-width: 640px) {
    height: 100%;
    object-fit: cover;
  }
`

const WebcamCanvas = styled.canvas`
  display: none;
`

const WebcamButton = styled.button`
  position: absolute;
  bottom: 10px; /* keeps button inside the webcam box */
  left: 50%;
  transform: translateX(-50%);
  background-color: white;
  color: black;
  border: none;
  border-radius: 25px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  &:hover {
    background-color: black;
    color: white;
  }

  @media (max-width: 640px) {
    padding: 7px 14px;
    font-size: 12px;
  }
`
const WebcamCapture = () => {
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
        stopWebcam()
      }
    }
  }

  const resetState = () => {
    stopWebcam()
    setCapturedImage(null)
  }

  return (
    <WebcamContainer>
      {capturedImage ? (
        <>
          <PreviewImg src={capturedImage} alt="Captured" />
          <WebcamButton onClick={resetState}>Retake</WebcamButton>
        </>
      ) : (
        <>
          <WebcamVideo ref={videoRef} autoPlay muted playsInline />
          <WebcamCanvas ref={canvasRef} />
          {!mediaStream ? (
            <WebcamButton onClick={startWebcam}>Start Webcam</WebcamButton>
          ) : (
            <WebcamButton onClick={captureImage}>Capture</WebcamButton>
          )}
        </>
      )}
    </WebcamContainer>
  )
}

export default WebcamCapture
