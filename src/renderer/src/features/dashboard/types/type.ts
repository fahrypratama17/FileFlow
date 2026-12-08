import { FileFlowPage } from '@/shared/types/type'
import type { LucideIcon } from 'lucide-react'

export interface StatProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
  color: string
}

export interface DashboardAction {
  id: FileFlowPage
  label: string
  description: string
  icon: LucideIcon
  color: string
}
