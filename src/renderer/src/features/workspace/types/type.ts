import { FileFlowPage, FileItem, Workspace } from '@/shared/types/type';

export interface WorkspaceState {
  page: FileFlowPage
  workspace: Workspace | null
  files: FileItem[]
  loading: boolean
  watching: boolean

  setPage: (page: FileFlowPage) => void
  setWorkspace: (Workspace: Workspace | null) => void
  setLoading: (loading: boolean) => void
  setWatching: (watching: boolean) => void
}
