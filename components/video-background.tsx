"use client"

import { useRef, useEffect, useCallback } from "react"
import Hls from "hls.js"

const HLS_URL = "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<Hls | null>(null)
  const opacityRef = useRef(0)
  const animationFrameRef = useRef<number | null>(null)
  const fadingOutRef = useRef(false)

  // Fade duration in milliseconds
  const FADE_IN_DURATION = 1000
  const FADE_OUT_DURATION = 800
  const FADE_OUT_TIME_BEFORE_END = 0.8

  const cancelAnimation = useCallback(() => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }, [])

  const fadeIn = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    cancelAnimation()
    fadingOutRef.current = false

    const startOpacity = opacityRef.current
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      if (fadingOutRef.current) return

      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / FADE_IN_DURATION, 1)
      const newOpacity = startOpacity + (1 - startOpacity) * progress

      opacityRef.current = newOpacity
      video.style.opacity = String(newOpacity)

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)
  }, [cancelAnimation])

  const fadeOut = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    cancelAnimation()
    fadingOutRef.current = true

    const startOpacity = opacityRef.current
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      if (!fadingOutRef.current) return

      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / FADE_OUT_DURATION, 1)
      const newOpacity = startOpacity * (1 - progress)

      opacityRef.current = newOpacity
      video.style.opacity = String(newOpacity)

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)
  }, [cancelAnimation])

  const handleCanPlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    video.play()
    fadeIn()
  }, [fadeIn])

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    const timeRemaining = video.duration - video.currentTime

    if (timeRemaining <= FADE_OUT_TIME_BEFORE_END && !fadingOutRef.current) {
      fadeOut()
    }
  }, [fadeOut])

  const handleEnded = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = 0
    video.play()
    fadeIn()
  }, [fadeIn])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: false,
      })

      hlsRef.current = hls
      hls.loadSource(HLS_URL)
      hls.attachMedia(video)

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {})
      })

      return () => {
        cancelAnimation()
        hls.destroy()
      }
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_URL
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {})
      })
    }

    return () => {
      cancelAnimation()
    }
  }, [cancelAnimation])

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 w-[115%] h-[115%] left-1/2 -translate-x-1/2 top-0 object-cover object-top"
      style={{ opacity: 0 }}
      muted
      playsInline
      loop
      onCanPlay={handleCanPlay}
      onTimeUpdate={handleTimeUpdate}
      onEnded={handleEnded}
    />
  )
}
