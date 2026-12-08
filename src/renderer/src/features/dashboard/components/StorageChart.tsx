import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useStorageChart } from '../hooks/useStorageChart'
import { formatBytes } from '@/shared/lib/file-util'

const StorageChart = () => {
  const { categories, totalSize } = useStorageChart()

  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <h2 className="text-lg font-semibold">Storage Breakdown</h2>

      <p className="mt-1 text-sm text-muted">Storage usage by file category</p>

      <div className="relative mt-5 h-64">
        {totalSize > 0 ? (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="size"
                  nameKey="name"
                  innerRadius={75}
                  outerRadius={105}
                  paddingAngle={3}
                  stroke="none"
                >
                  {categories.map((category) => (
                    <Cell key={category.name} fill={category.color} />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => formatBytes(Number(value))} />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-muted">Total storage</span>

              <strong className="mt-1 text-xl">{formatBytes(totalSize)}</strong>
            </div>
          </>
        ) : (
          <div className="grid h-full place-items-center">
            <p className="text-sm text-muted">No storage data available</p>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {categories.map((category) => (
          <div key={category.name} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: category.color }} />

              <span className="text-sm">{category.name}</span>
            </div>

            <span className="text-sm font-medium">{formatBytes(category.size)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
export default StorageChart
