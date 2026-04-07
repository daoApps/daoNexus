import type { LucideIcon } from 'lucide-react'

export interface AppConfig {
  id: string
  name: string
  nameZh: string
  description: string
  icon: LucideIcon
  path: string
  color: string
  category: AppCategory
}

export type AppCategory = 'community' | 'productivity' | 'tools' | 'admin'

export interface AppCategoryConfig {
  id: AppCategory
  name: string
  nameZh: string
  description: string
}
