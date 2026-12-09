import FileTable from '@/shared/components/FileTable'
import { useBatchRename } from '../hooks/useBatchRename'
import OperationPreview from '@/shared/components/OperationPreview'

const BatchRename = () => {
  const {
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
  } = useBatchRename()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Batch Rename</h1>

      <div className="space-y-5 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-semibold">Naming Pattern</h2>

        <div className="grid grid-cols-2 gap-5">
          <label className="text-sm">
            Prefix
            <input
              className={inputClass}
              value={prefix}
              placeholder="project_"
              onChange={(event) => setPrefix(event.target.value)}
            />
          </label>

          <label className="text-sm">
            Suffix
            <input
              className={inputClass}
              value={suffix}
              placeholder="_final"
              onChange={(event) => setSuffix(event.target.value)}
            />
          </label>

          <label className="text-sm">
            Naming Mode
            <select
              className={inputClass}
              value={numbering ? 'number' : 'original'}
              onChange={(event) => setNumbering(event.target.value === 'number')}
            >
              <option value="original">Keep original name</option>
              <option value="number">Sequential numbering</option>
            </select>
          </label>

          <label className="text-sm">
            Start Number
            <input
              className={inputClass}
              type="number"
              min={1}
              value={start}
              onChange={(event) => setStart(Math.max(1, Number(event.target.value)))}
            />
          </label>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted">{selected.length} selected files</span>

          <button
            disabled={!selected.length || operation.busy}
            onClick={() =>
              operation.preview({
                kind: 'rename',
                paths: selected,
                prefix,
                suffix,
                numbering,
                start
              })
            }
            className="rounded-lg bg-sage-dark px-4 py-3 text-sm text-white"
          >
            Preview Rename
          </button>
        </div>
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
export default BatchRename
