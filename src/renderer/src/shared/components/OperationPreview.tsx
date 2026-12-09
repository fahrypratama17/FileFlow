import { OperationProps } from '../types/type'

const OperationPreview = ({ plan, onCancel, onConfirm, busy }: OperationProps) => {
  const ready = plan.operations.filter((operation) => operation.status === 'ready').length

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Operation preview"
        className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl bg-surface p-6 shadow-xl"
      >
        <p className="text-xs font-semibold tracking-widest text-sage-dark">DRY RUN</p>

        <h2 className="mt-2 text-2xl font-semibold">Review Changes</h2>

        <p className="mt-1 text-sm text-muted">
          {ready} ready · {plan.operations.length - ready} conflicts
        </p>

        <div className="my-5 flex-1 space-y-2 overflow-y-auto">
          {plan.operations.map((operation) => (
            <div key={operation.from} className="rounded-xl border border-line p-4 text-sm">
              <span
                className={`rounded px-2 py-1 text-xs ${
                  operation.status === 'ready' ? 'bg-sage-light' : 'bg-rose/30'
                }`}
              >
                {operation.status}
              </span>

              <p className="mt-3 break-all font-medium">{operation.from}</p>

              <p className="mt-1 break-all text-muted">→ {operation.to}</p>

              {operation.reason && <p className="mt-2 text-xs text-red-700">{operation.reason}</p>}
            </div>
          ))}

          {!plan.operations.length && (
            <p className="py-8 text-center text-muted">No matching changes.</p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={busy}
            className="rounded-lg border border-line px-5 py-2.5"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={busy || ready === 0}
            className="rounded-lg bg-sage-dark px-5 py-2.5 text-white"
          >
            {busy ? 'Processing...' : `Apply ${ready} changes`}
          </button>
        </div>
      </div>
    </div>
  )
}
export default OperationPreview
