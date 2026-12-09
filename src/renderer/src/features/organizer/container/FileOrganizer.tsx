import { FolderTree } from 'lucide-react'
import { useFileOrganizer } from '../hooks/useFileOrganizer'
import FileTable from '@/shared/components/FileTable'
import OperationPreview from '@/shared/components/OperationPreview'

const FileOrganizer = () => {
  const { files, workspace, selected, setSelected, operation, organize } = useFileOrganizer()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-sage-dark">MANAGE</p>

        <h1 className="mt-2 text-3xl font-semibold">File Organizer</h1>

        <p className="mt-2 text-sm text-muted">Automatically group files into organized folders.</p>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5">
        <div>
          <h2 className="font-semibold">Organize by category</h2>

          <p className="mt-1 text-sm text-muted">
            {selected.length > 0
              ? `${selected.length} files selected`
              : 'All top-level files will be considered'}
          </p>
        </div>

        <button
          disabled={!workspace || operation.busy}
          onClick={organize}
          className="flex items-center gap-2 rounded-lg bg-sage-dark px-4 py-2.5 text-sm text-white"
        >
          <FolderTree size={18} />
          Preview Organization
        </button>
      </div>

      <FileTable files={files} selected={selected} onSelect={setSelected} />

      {operation.plan && (
        <OperationPreview
          plan={operation.plan}
          busy={operation.busy}
          onCancel={operation.cancel}
          onConfirm={() => operation.execute(() => setSelected([]))}
        />
      )}
    </div>
  )
}
export default FileOrganizer
