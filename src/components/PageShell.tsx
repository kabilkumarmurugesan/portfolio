import type { PropsWithChildren, ReactNode } from 'react'
import { SectionHeading } from './SectionHeading'

interface PageShellProps extends PropsWithChildren {
  eyebrow: string
  title: string
  description: string
  aside?: ReactNode
}

export function PageShell({ eyebrow, title, description, aside, children }: PageShellProps) {
  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {aside}
      </div>
      {children}
    </div>
  )
}