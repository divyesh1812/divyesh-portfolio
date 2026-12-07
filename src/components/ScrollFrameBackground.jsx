import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 30;

function getFrameUrl(index) {
  const filename = `ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;
  return `${import.meta.env.BASE_URL}frames/${filename}`;
}

function getScrollFrameIndex() {
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );
  const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  return Math.round(progress * (FRAME_COUNT - 1));
}

export default function ScrollFrameBackground() {
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', {
      alpha: false,
      desynchronized: true
    });

    if (!canvas || !context) {
      console.error('Unable to initialize the scroll-frame background canvas.');
      return undefined;
    }

    const images = Array.from({ length: FRAME_COUNT }, () => new Image());
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let requestedFrame = 0;
    let renderedFrame = -1;
    let renderRequest = 0;
    let loadedCount = 0;
    let failedFrames = [];
    let disposed = false;

    const findLoadedFrame = () => {
      const requestedImage = images[requestedFrame];
      if (requestedImage.complete && requestedImage.naturalWidth > 0) {
        return { image: requestedImage, index: requestedFrame };
      }

      for (let distance = 1; distance < FRAME_COUNT; distance++) {
        const beforeIndex = requestedFrame - distance;
        const afterIndex = requestedFrame + distance;
        const beforeImage = images[beforeIndex];
        const afterImage = images[afterIndex];

        if (beforeImage?.complete && beforeImage.naturalWidth > 0) {
          return { image: beforeImage, index: beforeIndex };
        }
        if (afterImage?.complete && afterImage.naturalWidth > 0) {
          return { image: afterImage, index: afterIndex };
        }
      }

      return null;
    };

    const drawFrame = () => {
      renderRequest = 0;
      const frame = findLoadedFrame();
      if (!frame || frame.index === renderedFrame) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const scale = Math.max(
        width / frame.image.naturalWidth,
        height / frame.image.naturalHeight
      );
      const drawWidth = frame.image.naturalWidth * scale;
      const drawHeight = frame.image.naturalHeight * scale;

      context.clearRect(0, 0, width, height);
      context.drawImage(
        frame.image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight
      );
      renderedFrame = frame.index;
      setIsReady(true);
    };

    const scheduleDraw = () => {
      if (!renderRequest && !disposed) {
        renderRequest = window.requestAnimationFrame(drawFrame);
      }
    };

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      renderedFrame = -1;
      scheduleDraw();
    };

    const handleScroll = () => {
      if (!reducedMotion) {
        requestedFrame = getScrollFrameIndex();
        scheduleDraw();
      }
    };

    const handleImageLoad = () => {
      loadedCount += 1;
      scheduleDraw();
      if (loadedCount + failedFrames.length === FRAME_COUNT && failedFrames.length) {
        console.error('Unable to load scroll-background frames:', failedFrames);
      }
    };

    const handleImageError = (event) => {
      failedFrames.push(event.currentTarget.src);
      if (loadedCount + failedFrames.length === FRAME_COUNT) {
        console.error('Unable to load scroll-background frames:', failedFrames);
      }
    };

    resizeCanvas();
    if (!reducedMotion) {
      requestedFrame = getScrollFrameIndex();
      window.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('resize', resizeCanvas, { passive: true });

    images.forEach((image, index) => {
      image.decoding = 'async';
      image.onload = handleImageLoad;
      image.onerror = handleImageError;
      image.src = getFrameUrl(index);
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(renderRequest);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  return (
    <div
      className={`scroll-frame-background${isReady ? ' scroll-frame-background--ready' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="scroll-frame-background__canvas" />
    </div>
  );
}
