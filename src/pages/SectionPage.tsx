import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'

interface SectionPageProps {
  number: string
  title: string
  description: string
}

export default function SectionPage({
  number,
  title,
  description,
}: SectionPageProps) {
  return (
    <section className="flex min-h-[80svh] flex-col justify-center pt-32 pb-24">
      <div className="site-container">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          RUVIK MEDIA — {number}
        </p>

        <AnimatedHeading
          lines={[title]}
          className="font-heading text-[clamp(3rem,10vw,10rem)] leading-none tracking-tighter"
        />

        <Reveal className="mt-8 max-w-xl" delay={0.08}>
          <p className="text-base leading-relaxed text-muted">
            {description}
          </p>
        </Reveal>

        <div className="mt-12 border-t border-border pt-6">
          <p className="font-mono text-xs tracking-widest text-muted">
            SECCIÓN EN DESARROLLO
          </p>
        </div>

        <Reveal delay={0.12}>
          <Link
            to="/"
            className="group mt-12 inline-flex items-center gap-3 text-sm transition-colors hover:text-muted"
          >
            <ArrowLeft size={18} className="link-arrow" data-direction="left" aria-hidden="true" />
            Volver al inicio
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
