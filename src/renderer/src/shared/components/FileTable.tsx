import { Search } from 'lucide-react'
import { FileTableProps } from '../types/type'
import { useState } from 'react'
import { categoryIcon } from '../const/const'
import { formatBytes } from '../lib/file-util'

const FileTable = ({ files, selected = [], onSelect }: FileTableProps) => {
  const [query, setQuery] = useState('')

  const filtered = files.filter((file) =>
    `${file.name} ${file.path}`.toLowerCase().includes(query.toLowerCase())
  )

  const visible = filtered.slice(0, 250)

  const toggleFile = (path: string) => {
    if (!onSelect) return

    onSelect(
      selected.includes(path) ? selected.filter((item) => item !== path) : [...selected, path]
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line p-4">
        <div className="flex items-center gap-2 rounded-lg border border-line px-3 py-2">
          <Search size={17} className="text-muted" />

          <input
            placeholder="Search files..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 bg-transparent text-sm"
          />
        </div>

        <span className="text-xs text-muted">{filtered.length} files</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/40 text-xs text-muted">
            <tr>
              {onSelect && (
                <th className="p-4">
                  <input
                    type="checkbox"
                    aria-label="Select visible files"
                    checked={
                      visible.length > 0 && visible.every((file) => selected.includes(file.path))
                    }
                    onChange={(event) =>
                      onSelect(
                        event.target.checked
                          ? [...new Set([...selected, ...visible.map((file) => file.path)])]
                          : selected.filter((path) => !visible.some((file) => file.path === path))
                      )
                    }
                  />
                </th>
              )}

              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Size</th>
              <th className="p-4 font-medium">Location</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((file) => {
              const Icon = categoryIcon[file.category as keyof typeof categoryIcon] ?? File

              return (
                <tr key={file.id} className="border-t border-line hover:bg-cream/20">
                  {onSelect && (
                    <td className="p-4">
                      <input
                        type="checkbox"
                        aria-label={`Select ${file.name}`}
                        checked={selected.includes(file.path)}
                        onChange={() => toggleFile(file.path)}
                      />
                    </td>
                  )}

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-sage-light p-2 text-sage-dark">
                        <Icon size={18} />
                      </div>

                      <span className="font-medium">{file.name}</span>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="rounded-md bg-cream px-2.5 py-1 text-xs">{file.category}</span>
                  </td>

                  <td className="whitespace-nowrap p-4">{formatBytes(file.size)}</td>

                  <td title={file.path} className="max-w-60 truncate p-4 text-xs text-muted">
                    {file.path}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {!visible.length && (
          <div className="p-12 text-center text-sm text-muted">No files found.</div>
        )}
      </div>

      {filtered.length > 250 && (
        <p className="border-t border-line p-3 text-xs text-muted">
          Showing first 250 matches. Use search to narrow results.
        </p>
      )}
    </div>
  )
}
export default FileTable
