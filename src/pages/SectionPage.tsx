import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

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
    <section className="flex min-h-[80svh] flex-col justify-center px-6 pt-32 pb-24 md:px-14 lg:px-20">
      <div className="mx-auto w-full max-w-400">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          RUVIK MEDIA — {number}
        </p>

        <h1 className="font-heading text-[clamp(3rem,10vw,10rem)] leading-none tracking-tighter">
          {title}
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
          {description}
        </p>

        <div className="mt-12 border-t border-border pt-6">
          <p className="font-mono text-xs tracking-widest text-muted">
            SECCIÓN EN DESARROLLO
          </p>
        </div>

        <Link
          to="/"
          className="mt-12 inline-flex items-center gap-3 text-sm transition-colors hover:text-muted"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}