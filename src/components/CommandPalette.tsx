import { AnimatePresence, motion } from 'framer-motion'
import type { CommandAction } from '../types'

interface CommandPaletteProps {
  actions: CommandAction[]
  isOpen: boolean
  query: string
  onChange: (value: string) => void
  onClose: () => void
  onSelect: (path: string) => void
}

export function CommandPalette({ actions, isOpen, query, onChange, onClose, onSelect }: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/75 px-4 pt-24 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/90 p-4 shadow-[0_30px_120px_rgba(2,6,23,0.7)]"
          >
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3">
              <input
                autoFocus
                value={query}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Jump to a section, project, or case study"
                className="w-full border-none bg-transparent text-base text-white outline-none placeholder:text-slate-500"
              />
            </div>
            <div className="mt-4 max-h-[24rem] overflow-y-auto">
              {actions.map((action) => (
                <button
                  key={action.path}
                  type="button"
                  onClick={() => onSelect(action.path)}
                  className="flex w-full items-start justify-between rounded-[1.25rem] px-4 py-4 text-left transition hover:bg-white/5"
                >
                  <span>
                    <span className="block text-sm font-semibold text-white">{action.label}</span>
                    <span className="mt-1 block text-sm text-slate-400">{action.description}</span>
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-400">
                    Go
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}