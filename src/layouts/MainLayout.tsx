import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { Command, Menu, X } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { commandActions, navItems, socialLinks } from '../constants/site'
import { CommandPalette } from '../components/CommandPalette'
import { CustomCursor } from '../components/CustomCursor'
import { FloatingDock } from '../components/FloatingDock'
import { MouseSpotlight } from '../components/MouseSpotlight'
import { useTheme } from '../hooks/useTheme'
import { useCommandPalette } from '../hooks/useCommandPalette'
import { useLenisScroll } from '../hooks/useLenisScroll'
import { fadeUp } from '../utils/motion'
import { ParticleBackground } from '../components/ParticleBackground'
import { ScrollProgress } from '../components/ScrollProgress'
import { ScrollToTopButton } from '../components/ScrollToTopButton'
import { ThemeToggle } from '../components/ThemeToggle'

export function MainLayout() {
  const location = useLocation()
  const shellRef = useRef<HTMLDivElement | null>(null)
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { filteredActions, execute, isOpen, query, setIsOpen, setQuery } = useCommandPalette(commandActions)

  useLenisScroll()

  useEffect(() => {
    if (!shellRef.current) {
      return
    }

    gsap.fromTo(
      shellRef.current.querySelectorAll('[data-shell-intro]'),
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out' },
    )
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsMenuOpen(false)
  }, [location.pathname])

  const socialItems = useMemo(() => socialLinks, [])

  return (
    <div ref={shellRef} className="relative min-h-screen overflow-x-hidden bg-[#f8fafc] text-slate-900 transition-colors duration-300 dark:bg-[#030712] dark:text-white">
      <ScrollProgress />
      <CustomCursor />
      <MouseSpotlight />
      <ParticleBackground />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_25%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.18),transparent_20%),linear-gradient(180deg,rgba(3,7,18,0)_0%,rgba(3,7,18,0.55)_100%)] dark:opacity-100" />

      <div className="relative z-10">
        <header data-shell-intro className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-200/60 bg-white/65 px-4 py-3 shadow-[0_20px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/55">
            <NavLink to="/" className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#3b82f6_0%,#8b5cf6_52%,#06b6d4_100%)] font-display text-lg font-semibold text-white shadow-[0_16px_40px_rgba(59,130,246,0.3)]">
                KK
              </div>
              <div>
                <p className="font-display text-lg font-semibold tracking-tight text-slate-950 dark:text-white">Kabil Kumar</p>
                <p className="text-[11px] uppercase tracking-[0.34em] text-slate-500 dark:text-slate-400">React Specialist</p>
              </div>
            </NavLink>

            <nav className="hidden items-center gap-1 xl:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-950 text-white shadow-[0_8px_30px_rgba(15,23,42,0.28)] dark:bg-white dark:text-slate-950' : 'text-slate-600 hover:bg-slate-900/5 hover:text-sky-500 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-sky-300'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="hidden items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-sm text-slate-600 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 xl:inline-flex"
              >
                <Command className="h-4 w-4" />
                Ctrl + K
              </button>
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
              <button
                type="button"
                onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/80 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white lg:hidden"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mx-4 mt-3 rounded-[1.75rem] border border-slate-200/70 bg-white/80 px-5 py-4 shadow-lg backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80 lg:hidden"
              >
                <div className="grid gap-2">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-200'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <main data-shell-intro className="mx-auto min-h-[calc(100vh-164px)] max-w-[88rem] px-5 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <motion.div key={location.pathname} variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.45, ease: 'easeOut' }}>
            <Outlet />
          </motion.div>
        </main>

        <footer data-shell-intro className="mx-4 mb-24 rounded-[2rem] border border-slate-200/70 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70 sm:mx-6 lg:mx-8 xl:mb-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[1.3fr_0.7fr_0.8fr] lg:px-8">
            <div className="space-y-4">
              <p className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">Kabil Kumar</p>
              <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
                Front-End Developer designing premium interfaces, scalable React architectures, and product experiences that feel precise under real-world load.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">Quick Links</p>
              <div className="mt-4 grid gap-2 text-sm">
                {navItems.slice(0, 6).map((item) => (
                  <NavLink key={item.path} to={item.path} className="text-slate-600 transition hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-300">
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">Connect</p>
              <div className="mt-4 grid gap-2 text-sm">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-slate-600 transition hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-300"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-200/70 px-5 py-4 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
            Copyright © {new Date().getFullYear()} Kabil Kumar. All rights reserved.
          </div>
        </footer>
      </div>

      <FloatingDock />
      <ScrollToTopButton />
      <CommandPalette
        actions={filteredActions}
        isOpen={isOpen}
        query={query}
        onChange={setQuery}
        onClose={() => setIsOpen(false)}
        onSelect={execute}
      />
    </div>
  )
}