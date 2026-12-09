import { useWorkspaceStore } from '@/features/workspace/store/workspace.store'
import { useFileOperations } from '@/shared/hooks/useFileOperations'
import { useState } from 'react'

export const useFileOrganizer = () => {
  const files = useWorkspaceStore((state) => state.files)
  const workspace = useWorkspaceStore((state) => state.workspace)

  const [selected, setSelected] = useState<string[]>([])

  const operation = useFileOperations()

  const organize = () => {
    operation.preview({ kind: 'organize', paths: selected })
  }

  return { files, workspace, selected, setSelected, operation, organize }
}
