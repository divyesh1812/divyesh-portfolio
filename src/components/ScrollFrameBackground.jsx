import { useEffect, useRef, useState } from 'react'
import { scrollFrames } from '../data/portfolioData'

/**
 * Draws an image onto a canvas using object-fit: cover proportions.
 */
function drawCoverImage(ctx, img, canvasWidth, canvasHeight) {
  if (!img || !img.complete || img.naturalWidth === 0) return

  const imgRatio = img.naturalWidth / img.naturalHeight
  const canvasRatio = canvasWidth / canvasHeight

  let drawWidth
  let drawHeight
  let offsetX
  let offsetY

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth
    drawHeight = canvasWidth / imgRatio
    offsetX = 0
    offsetY = (canvasHeight - drawHeight) * 0.5
  } else {
    drawHeight = canvasHeight
    drawWidth = canvasHeight * imgRatio
    offsetX = (canvasWidth - drawWidth) * 0.5
    offsetY = 0
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
}

/**
 * Preloads all 30 frames from frames/ and renders a smooth scroll-controlled
 * frame-by-frame sequence on a responsive canvas using requestAnimationFrame.
 */
export default function ScrollFrameBackground() {
  const canvasRef = useRef(null)
  const [displayFrame, setDisplayFrame] = useState(1)
  const [showHud, setShowHud] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || scrollFrames.length === 0) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const totalFrames = scrollFrames.length
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // Preload every frame so scroll scrubbing does not wait on network requests.
    const preloadedImages = new Array(totalFrames)
    let isDisposed = false
    let lastDrawnIndex = -1

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = window.innerWidth
      const height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lastDrawnIndex = -1
      const firstImg = preloadedImages[0]
      if (
        prefersReducedMotion &&
        firstImg &&
        firstImg.complete &&
        firstImg.naturalWidth > 0
      ) {
        drawCoverImage(ctx, firstImg, width, height)
        lastDrawnIndex = 0
      }
    }

    syncCanvasSize()

    let targetFrameFloat = 0
    let currentFrameFloat = 0

    const updateScrollTarget = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0
      targetFrameFloat = progress * (totalFrames - 1)
      setShowHud(window.scrollY > window.innerHeight * 0.45)
    }

    scrollFrames.forEach((src, index) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (isDisposed) return
        if (prefersReducedMotion && index === 0 && lastDrawnIndex === -1) {
          drawCoverImage(ctx, img, window.innerWidth, window.innerHeight)
          lastDrawnIndex = 0
        }
      }
      img.onerror = () => {
        if (!isDisposed) {
          console.error(`Unable to load scroll animation frame: ${src}`)
        }
      }
      img.src = src
      preloadedImages[index] = img
    })

    updateScrollTarget()

    let rafId = 0

    const renderLoop = () => {
      if (isDisposed) return

      if (prefersReducedMotion) {
        const firstImg = preloadedImages[0]
        if (firstImg && firstImg.complete && firstImg.naturalWidth > 0) {
          if (lastDrawnIndex !== 0) {
            drawCoverImage(ctx, firstImg, window.innerWidth, window.innerHeight)
            lastDrawnIndex = 0
          }
          return
        }
        rafId = window.requestAnimationFrame(renderLoop)
        return
      }

      currentFrameFloat += (targetFrameFloat - currentFrameFloat) * 0.16
      const nextIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(currentFrameFloat))
      )

      if (nextIndex !== lastDrawnIndex) {
        let frameIndex = -1
        let nearestDistance = Infinity

        preloadedImages.forEach((candidate, index) => {
          if (!candidate || !candidate.complete || candidate.naturalWidth === 0) {
            return
          }

          const distance = Math.abs(index - nextIndex)
          if (distance < nearestDistance) {
            frameIndex = index
            nearestDistance = distance
          }
        })

        if (frameIndex !== -1 && frameIndex !== lastDrawnIndex) {
          drawCoverImage(
            ctx,
            preloadedImages[frameIndex],
            window.innerWidth,
            window.innerHeight
          )
          lastDrawnIndex = frameIndex
          setDisplayFrame((prev) =>
            prev === frameIndex + 1 ? prev : frameIndex + 1
          )
        }
      }

      rafId = window.requestAnimationFrame(renderLoop)
    }

    rafId = window.requestAnimationFrame(renderLoop)

    window.addEventListener('scroll', updateScrollTarget, { passive: true })
    window.addEventListener('resize', syncCanvasSize)

    return () => {
      isDisposed = true
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateScrollTarget)
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [])

  const formattedFrame = String(displayFrame).padStart(2, '0')
  const formattedTotal = String(scrollFrames.length).padStart(2, '0')

  return (
    <>
      <div
        className="scroll-frames-layer"
        data-current-frame={displayFrame}
        data-total-frames={scrollFrames.length}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="scroll-frames-canvas" />
        <div className="scroll-frames-scrim" />
      </div>

      <div
        className={`frame-hud ${showHud ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <span className="frame-hud-dot" />
        <span>
          FRAME {formattedFrame} / {formattedTotal}
        </span>
      </div>
    </>
  )
}
