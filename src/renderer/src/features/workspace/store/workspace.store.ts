import { create } from 'zustand'
import { WorkspaceState } from '../types/type'

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  page: 'dashboard',

  workspace: null,
  files: [],
  loading: false,
  watching: false,

  setPage: (page) => set({ page }),

  setWorkspace: (workspace) => set({ workspace, files: workspace?.files ?? [] }),

  setLoading: (loading) => set({ loading }),

  setWatching: (watching) => set({ watching })
}))
