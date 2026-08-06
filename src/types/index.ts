import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'

export interface NavItem {
  label: string
  path: string
  commandLabel?: string
}

export interface SocialLink {
  label: string
  href: string
  icon: IconType
}

export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  title: string
  description: string
  skills: Skill[]
  accent: string
}

export interface CareerMilestone {
  year: string
  title: string
  company: string
  description: string
  tech: string[]
}

export interface ExperienceSummary {
  title: string
  company: string
  duration: string
  location: string
  responsibilities: string[]
  technologies?: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  overview?: string
  challenge?: string
  solution?: string
  architecture?: string[]
  businessImpact?: string
  features: string[]
  techStack: string[]
  screenshots?: string[]
  liveUrl: string
  githubUrl: string
  category: string
  caseStudyPath?: string
  featured?: boolean
}

export interface Achievement {
  label: string
  value: number
  suffix: string
  description: string
}

export interface Certification {
  title: string
  issuer: string
  year: string
  summary: string
  icon: LucideIcon
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
}

export interface CommandAction {
  label: string
  description: string
  path: string
}

export interface SpotlightPosition {
  x: number
  y: number
}

export interface PageMeta {
  title: string
  description: string
}