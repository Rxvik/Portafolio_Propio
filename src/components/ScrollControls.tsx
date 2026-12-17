import { ArrowUp } from 'lucide-react'
import { motion, type MotionValue } from 'motion/react'

interface ScrollControlsProps {
  progress: MotionValue<number>
  showBackToTop: boolean
  onBackToTop: () => void
}

export default function ScrollControls({ progress, showBackToTop, onBackToTop }: ScrollControlsProps) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px origin-left bg-white/70"
      />

      {showBackToTop && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40">
          <div className="site-container flex justify-end">
            <button
              type="button"
              onClick={onBackToTop}
              aria-label="Volver al inicio de la página"
              className="press-feedback group pointer-events-auto grid size-11 place-items-center rounded-full border border-white/25 bg-background/90 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-background"
            >
              <ArrowUp size={19} className="link-arrow" data-direction="up" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
