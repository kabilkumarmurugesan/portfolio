import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CommandAction } from '../types'

export function useCommandPalette(actions: CommandAction[]) {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsOpen((currentValue) => !currentValue)
      }

      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filteredActions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return actions
    }

    return actions.filter((action) =>
      `${action.label} ${action.description}`.toLowerCase().includes(normalizedQuery),
    )
  }, [actions, query])

  const execute = (path: string) => {
    navigate(path)
    setIsOpen(false)
    setQuery('')
  }

  return {
    isOpen,
    query,
    filteredActions,
    setIsOpen,
    setQuery,
    execute,
  }
}