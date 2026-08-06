import { motion } from 'framer-motion'
import { socialLinks } from '../constants/site'

export function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks.map(({ href, icon: Icon, label }) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/80 text-slate-700 shadow-sm backdrop-blur transition hover:border-sky-400/50 hover:text-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
          aria-label={label}
        >
          <Icon className="h-4 w-4" />
        </motion.a>
      ))}
    </div>
  )
}