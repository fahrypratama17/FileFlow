import FileTable from '@/shared/components/FileTable'
import { useDashboard } from '../hooks/useDashboard'
import { ArrowUpRight, Files, FolderTree, HardDrive, Workflow } from 'lucide-react'
import { dashboardAction } from '../const/const'
import StorageChart from '../components/StorageChart'
import StatCard from '../components/StatCard'
import { formatBytes } from '@/shared/lib/file-util'

const Dashboard = () => {
  const { setPage, files, watching, totalSize, categories, recentFiles } = useDashboard()

  return (
    <div className="space-y-7">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-sage-dark">
          YOUR DIGITAL WORKSPACE
        </p>

        <h1 className="text-4xl font-semibold tracking-tight">Your workspace.</h1>

        <p className="mt-2 text-sm text-muted">A little more organized, every day.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          title="Total Files"
          value={files.length.toLocaleString()}
          description="Files in workspace"
          icon={Files}
          color="#a3a380"
        />

        <StatCard
          title="Storage Used"
          value={formatBytes(totalSize)}
          description="Scanned file size"
          icon={HardDrive}
          color="#d6ce93"
        />

        <StatCard
          title="Categories"
          value={categories.length}
          description="Detected file categories"
          icon={FolderTree}
          color="#d8a48f"
        />

        <StatCard
          title="Active Rules"
          value={watching ? 1 : 0}
          description="Running automations"
          icon={Workflow}
          color="#bb8588"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <StorageChart />
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 xl:col-span-2">
          <h2 className="text-lg font-semibold">Quick Actions</h2>

          <p className="mt-1 text-sm text-muted">Make your workspace work for you.</p>

          <div className="mt-6 space-y-3">
            {dashboardAction.map((action) => {
              const Icon = action.icon

              return (
                <button
                  key={action.id}
                  onClick={() => setPage(action.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-line p-4 text-left hover:bg-cream/40"
                >
                  <span className={`rounded-lg p-3 ${action.color}`}>
                    <Icon size={20} />
                  </span>

                  <span className="flex-1">
                    <strong className="block text-sm">{action.label}</strong>

                    <small className="text-xs text-muted">{action.description}</small>
                  </span>

                  <ArrowUpRight size={17} />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Recently Modified Files</h2>

        <FileTable files={recentFiles} />
      </div>
    </div>
  )
}
export default Dashboard
