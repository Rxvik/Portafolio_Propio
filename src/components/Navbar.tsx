import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const links = [
  { name: 'Inicio', path: '/' },
  { name: 'Fotografía', path: '/fotografia' },
  { name: 'Video', path: '/video' },
  { name: 'Sobre mí', path: '/sobre-mi' },
  { name: 'Contacto', path: '/contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav
        aria-label="Navegación principal"
        className="relative z-10 mx-auto flex max-w-480 items-center justify-between px-6 py-7 md:px-14"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-heading text-2xl font-bold tracking-[0.25em] text-white"
        >
          RUVIK MEDIA
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative text-xs uppercase tracking-widest transition-colors duration-300 hover:text-white ${
                  isActive ? 'text-white' : 'text-white/65'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="text-white md:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-0 bg-background px-8 pt-28 pb-12 md:hidden"
          >
            <div className="flex flex-col gap-7">
              {links.map((link, index) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-5 font-heading text-3xl ${
                      isActive ? 'text-white' : 'text-muted'
                    }`
                  }
                >
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>

                  {link.name}
                </NavLink>
              ))}
            </div>

            <p className="mt-12 border-t border-border pt-6 font-mono text-xs tracking-widest text-muted">
              RUVIK MEDIA — PORTAFOLIO 
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}