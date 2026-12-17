import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { aboutPath } from '../data/team'

const links = [
  { name: 'Inicio', path: '/' },
  { name: 'Fotografía', path: '/fotografia' },
  { name: 'Video', path: '/video' },
  { name: 'Sobre nosotros', path: aboutPath },
  { name: 'Contacto', path: '/contacto' },
]

const navRow = 'site-container flex min-h-[var(--header-height)] items-center justify-between gap-4'
const brand = 'whitespace-nowrap font-heading text-xl font-bold tracking-[0.2em] text-white sm:text-2xl sm:tracking-[0.25em]'
const menuButton = 'press-feedback grid size-11 shrink-0 place-items-center text-white'

interface NavbarProps {
  hidden: boolean
  scrolled: boolean
}

export default function Navbar({ hidden, scrolled }: NavbarProps) {
  const { key } = useLocation()
  const brandRef = useRef<HTMLAnchorElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dialogRef.current?.close()
  }, [key])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')

    function closeOnDesktop(event: MediaQueryListEvent) {
      const dialog = dialogRef.current
      if (!event.matches || !dialog?.open) return

      dialog.close()
      brandRef.current?.focus({ preventScroll: true })
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function openMenu(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus({ preventScroll: true })
    dialogRef.current?.showModal()
    closeButtonRef.current?.focus()
    setOpen(true)
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent"
      data-hidden={hidden && !open}
      data-scrolled={scrolled}
    >
      <nav aria-label="Navegación principal" className={navRow}>
        <Link to="/" ref={brandRef} className={brand}>
          RUVIK MEDIA
        </Link>

        <div className="hidden items-center gap-2 md:flex min-[800px]:gap-4 lg:gap-9">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className="nav-route relative py-2 text-xs whitespace-nowrap uppercase tracking-widest text-white/65 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white hover:text-white aria-[current=page]:text-white"
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={openMenu}
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className={`${menuButton} md:hidden`}
        >
          <Menu size={28} aria-hidden="true" />
        </button>
      </nav>

      <dialog
        id="mobile-navigation"
        ref={dialogRef}
        onClose={event => setOpen(event.currentTarget.open)}
        aria-label="Menú principal"
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background text-primary backdrop:bg-background md:hidden"
      >
        <div className={navRow}>
          <Link to="/" onClick={closeMenu} className={brand}>
            RUVIK MEDIA
          </Link>

          <button
            type="button"
            ref={closeButtonRef}
            onClick={closeMenu}
            aria-label="Cerrar menú"
            className={menuButton}
          >
            <X size={28} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="site-container flex flex-col gap-2 border-t border-border pt-8 pb-12">
          {links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMenu}
              className="group flex min-h-12 items-center gap-4 py-2 font-heading text-3xl text-muted transition-colors hover:text-white sm:text-4xl aria-[current=page]:text-white"
            >
              <span aria-hidden="true" className="h-px w-4 shrink-0 bg-white opacity-0 group-aria-[current=page]:opacity-100" />
              {link.name}
            </NavLink>
          ))}
        </nav>
      </dialog>
    </header>
  )
}
