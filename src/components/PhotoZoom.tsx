import { useLayoutEffect, useRef, useState, type PointerEvent, type TouchEvent } from 'react'
import { ZoomIn, ZoomOut } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PortfolioImage from './PortfolioImage'

const zoomLevels = [1, 1.5, 2, 3, 4]
const control = 'press-feedback grid size-11 touch-manipulation place-items-center border border-border text-white enabled:hover:border-white enabled:hover:bg-white enabled:hover:text-background disabled:cursor-default disabled:opacity-40'

interface PhotoZoomProps {
  photo: PortfolioPhoto
  onSwipe?: (offset: number) => void
}

export default function PhotoZoom({ photo, onSwipe }: PhotoZoomProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const pan = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null)
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const anchor = useRef({ x: 0.5, y: 0.5 })
  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [level, setLevel] = useState(0)
  const [requestOriginal, setRequestOriginal] = useState(false)
  const [originalLoaded, setOriginalLoaded] = useState(false)
  const zoom = zoomLevels[level]
  const percentage = Math.round(zoom * 100)
  const zoomed = level > 0
  const fit = Math.min(viewport.width / photo.width, viewport.height / photo.height)
  const width = photo.width * fit * zoom
  const height = photo.height * fit * zoom
  const canvasWidth = Math.max(viewport.width, width)
  const canvasHeight = Math.max(viewport.height, height)

  useLayoutEffect(() => {
    const node = viewportRef.current
    if (!node) return

    function measure() {
      if (!node) return

      const { clientWidth: width, clientHeight: height } = node
      setViewport(previous => previous.width === width && previous.height === height ? previous : { width, height })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(node)
    measure()
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const node = viewportRef.current
    if (!node || !width || !height) return

    const frame = window.requestAnimationFrame(() => {
      node.scrollLeft = (canvasWidth - width - viewport.width) / 2 + width * anchor.current.x
      node.scrollTop = (canvasHeight - height - viewport.height) / 2 + height * anchor.current.y
    })

    return () => window.cancelAnimationFrame(frame)
  }, [width, height, canvasWidth, canvasHeight, viewport.width, viewport.height])

  function changeZoom(nextLevel: number) {
    const node = viewportRef.current

    if (node && width && height && nextLevel > 0) {
      anchor.current = {
        x: (node.scrollLeft + (viewport.width - canvasWidth + width) / 2) / width,
        y: (node.scrollTop + (viewport.height - canvasHeight + height) / 2) / height,
      }
    } else {
      anchor.current = { x: 0.5, y: 0.5 }
    }

    if (nextLevel > 0 && photo.original) setRequestOriginal(true)
    setLevel(nextLevel)
  }

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (!zoomed || event.pointerType !== 'mouse' || event.button !== 0) return

    const { pointerId, clientX, clientY, currentTarget } = event
    pan.current = { id: pointerId, x: clientX, y: clientY, left: currentTarget.scrollLeft, top: currentTarget.scrollTop }
    currentTarget.setPointerCapture(pointerId)
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    const start = pan.current
    if (start?.id !== event.pointerId) return

    event.currentTarget.scrollLeft = start.left + start.x - event.clientX
    event.currentTarget.scrollTop = start.top + start.y - event.clientY
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0]
    swipe.current = !zoomed && onSwipe && event.touches.length === 1
      ? { id: touch.identifier, x: touch.clientX, y: touch.clientY }
      : null
  }

  function finishSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = swipe.current
    swipe.current = null
    if (!start || zoomed || event.touches.length !== 0) return

    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === start.id)
    if (!touch) return

    const x = touch.clientX - start.x
    const y = touch.clientY - start.y
    if (Math.abs(x) >= 48 && Math.abs(x) > Math.abs(y) * 1.25) onSwipe?.(x < 0 ? 1 : -1)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <div
        ref={viewportRef}
        role={zoomed ? 'region' : undefined}
        aria-label={zoomed ? 'Fotografía ampliada. Usa las flechas para desplazarte.' : undefined}
        tabIndex={zoomed ? 0 : undefined}
        className={`min-h-0 flex-1 overflow-auto select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white [overflow-anchor:none] [scrollbar-width:none] ${
          zoomed ? 'cursor-grab [touch-action:pan-x_pan-y] active:cursor-grabbing' : 'touch-none'
        }`}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onLostPointerCapture={() => { pan.current = null }}
        onTouchStart={startSwipe}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => { swipe.current = null }}
        onKeyDown={event => {
          if (!zoomed || event.altKey || event.ctrlKey || event.metaKey) return

          const offsets: Record<string, [number, number]> = {
            ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60],
          }
          const offset = offsets[event.key]
          if (!offset) return

          event.preventDefault()
          event.stopPropagation()
          event.currentTarget.scrollBy({ left: offset[0], top: offset[1], behavior: 'instant' })
        }}
      >
        <div className="grid size-full place-items-center" style={fit ? { width: canvasWidth, height: canvasHeight } : undefined}>
          <div className="relative size-full" style={fit ? { width, height } : undefined}>
            <PortfolioImage photo={photo} loading="eager" className="h-full w-full object-contain" />

            {requestOriginal && photo.original && (
              <img
                src={photo.original.src}
                alt=""
                aria-hidden="true"
                width={photo.original.width}
                height={photo.original.height}
                draggable={false}
                decoding="async"
                onLoad={() => setOriginalLoaded(true)}
                className={`pointer-events-none absolute inset-0 size-full object-contain ${originalLoaded ? '' : 'invisible'}`}
              />
            )}
          </div>
        </div>
      </div>

      <div role="group" aria-label="Zoom de la fotografía" className="flex shrink-0 justify-center gap-2">
        <button type="button" aria-label="Alejar fotografía" disabled={!zoomed} onClick={() => changeZoom(level - 1)} className={control}>
          <ZoomOut size={19} aria-hidden="true" />
        </button>
        <button type="button" title="Restablecer zoom" disabled={!zoomed} onClick={() => changeZoom(0)} className={`${control} w-16 font-mono text-xs tabular-nums`}>
          <span aria-live="polite" aria-atomic="true">{percentage} %</span>
          <span className="sr-only">. Restablecer zoom</span>
        </button>
        <button type="button" aria-label="Acercar fotografía" disabled={level === zoomLevels.length - 1} onClick={() => changeZoom(level + 1)} className={control}>
          <ZoomIn size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
