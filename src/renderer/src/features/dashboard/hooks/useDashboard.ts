import { useWorkspaceStore } from '@/features/workspace/store/workspace.store'
import { getStorageCategory } from '@/shared/lib/file-util'

export const useDashboard = () => {
  const files = useWorkspaceStore((state) => state.files)
  const setPage = useWorkspaceStore((state) => state.setPage)
  const watching = useWorkspaceStore((state) => state.watching)

  const totalSize = files.reduce((total, file) => total + file.size, 0)

  const categories = getStorageCategory(files)

  const recentFiles = [...files].sort((a, b) => b.modifiedAt - a.modifiedAt).slice(0, 5)

  return { setPage, files, watching, totalSize, categories, recentFiles }
}
