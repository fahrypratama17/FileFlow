import { useState } from 'react'
import { toast } from 'sonner'
import { OperationOptions, OperationPlan } from '../types/type'
import { useWorkspaceStore } from '@/features/workspace/store/workspace.store'

export const useFileOperations = () => {
  const [plan, setPlan] = useState<OperationPlan | null>(null)
  const [busy, setBusy] = useState(false)

  const setWorkspace = useWorkspaceStore((state) => state.setWorkspace)

  const preview = async (options: OperationOptions) => {
    try {
      setBusy(true)

      const result = await window.fileflow.preview(options)

      setPlan(result)
    } catch (error) {
      toast.error(String(error))
    } finally {
      setBusy(false)
    }
  }

  const execute = async (onComplete?: () => void) => {
    if (!plan) return

    try {
      setBusy(true)

      const result = await window.fileflow.execute(plan.id)

      setPlan(null)

      if (result.errors.length > 0) {
        toast.warning(`${result.operations.length} completed, ${result.errors.length} failed`)
      } else {
        toast.success(`${result.operations.length} files processed`)
      }

      onComplete?.()

      setWorkspace(await window.fileflow.scan())
    } catch (error) {
      setPlan(null)
      toast.error(String(error))
    } finally {
      setBusy(false)
    }
  }

  return {
    plan,
    busy,
    preview,
    execute,
    cancel: () => setPlan(null)
  }
}
