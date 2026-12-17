import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'

const variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
}

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotionPreference()
  const [focused, setFocused] = useState(false)

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion || focused ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion || focused ? 0 : 0.42, delay: reduceMotion || focused ? 0 : delay, ease: 'easeOut' }}
      onFocusCapture={() => setFocused(true)}
    >
      {children}
    </motion.div>
  )
}
