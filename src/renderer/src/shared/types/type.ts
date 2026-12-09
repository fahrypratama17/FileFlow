export interface FileItem {
  id: string
  name: string
  path: string
  extension: string
  category: string
  size: number
  modifiedAt: number
}

export interface Workspace {
  path: string
  files: FileItem[]
  trucated: boolean
}

export interface StorageCategory {
  name: string
  size: number
  count: number
  color: string
}

export type FileFlowPage =
  | 'dashboard'
  | 'organizer'
  | 'batch-rename'
  | 'duplicates'
  | 'disk-analyzer'
  | 'automation'
  | 'history'
  | 'settings'

export interface AutomationRule {
  extension: string
  destination: string
}

export interface OperationOptions {
  kind: 'organize' | 'rename' | 'rule' | 'quarantine'
  paths?: string[]
  prefix?: string
  suffix?: string
  numbering?: boolean
  start?: number
  extension?: string
  destination?: string
}

export interface FileOperation {
  from: string
  to: string
  size: number
  modifiedAt: number
  status: 'ready' | 'conflict'
  reason?: string
}

export interface OperationPlan {
  id: string
  operations: FileOperation[]
}

export interface DuplicateGroup {
  hash: string
  files: FileItem[]
  reclaimable: number
}

export interface HistoryEntry {
  id: string
  kind: string
  workspace: string
  createdAt: string
  operations: (FileOperation & {
    hash: string
    undone?: boolean
  })[]
  errors: string[]
  status: 'running' | 'completed' | 'partial' | 'undone'
}

export interface FileFlowAPI {
  chooseFolder: () => Promise<Workspace | null>
  scan: () => Promise<Workspace>
  preview: (options: OperationOptions) => Promise<OperationPlan>
  execute: (id: string) => Promise<HistoryEntry>
  duplicates: () => Promise<DuplicateGroup[]>
  history: () => Promise<HistoryEntry[]>
  undo: (id: string) => Promise<HistoryEntry>
  watch: (rule: AutomationRule) => Promise<void>
  stopWatcher: () => Promise<void>
}

export interface FileTableProps {
  files: FileItem[]
  selected?: string[]
  onSelect?: (path: string[]) => void
}

export interface OperationProps {
  plan: OperationPlan
  onCancel: () => void
  onConfirm: () => void
  busy: boolean
}
