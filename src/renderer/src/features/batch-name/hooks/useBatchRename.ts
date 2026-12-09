import { useWorkspaceStore } from '@/features/workspace/store/workspace.store'
import { useFileOperations } from '@/shared/hooks/useFileOperations'
import { useState } from 'react'

export const useBatchRename = () => {
  const files = useWorkspaceStore((state) => state.files)

  const [selected, setSelected] = useState<string[]>([])
  const [prefix, setPrefix] = useState('')
  const [suffix, setSuffix] = useState('')
  const [numbering, setNumbering] = useState(false)
  const [start, setStart] = useState(1)

  const operation = useFileOperations()

  const inputClass = 'mt-2 w-full rounded-lg border border-line bg-canvas p-3 text-sm'

  return {
    files,
    selected,
    setSelected,
    prefix,
    setPrefix,
    suffix,
    setSuffix,
    numbering,
    setNumbering,
    start,
    setStart,
    operation,
    inputClass
  }
}
