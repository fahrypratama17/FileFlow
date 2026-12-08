import { useWorkspaceStore } from '@/features/workspace/store/workspace.store'
import { getStorageCategory } from '@/shared/lib/file-util'

export const useStorageChart = () => {
  const files = useWorkspaceStore((state) => state.files)

  const categories = getStorageCategory(files)

  const totalSize = files.reduce((total, file) => total + file.size, 0)

  return { categories, totalSize }
}
