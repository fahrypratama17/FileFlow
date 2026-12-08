import { StatProps } from '../types/type'

const StatCard = ({ title, value, description, icon: Icon, color }: StatProps) => {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted">{title}</span>

        <div className="rounded-xl p-3" style={{ backgroundColor: color }}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-semibold tracking-tight">{value}</h2>

      <p className="mt-2 text-xs text-muted">{description}</p>
    </div>
  )
}

export default StatCard
