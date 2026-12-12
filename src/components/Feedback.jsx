export function Spinner({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 space-y-4">
      <div className="spinner" role="status" aria-label={label} />
      <p className="text-xs uppercase tracking-[0.18em] text-inkMuted code-font">
        {label}…
      </p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="max-w-lg mx-auto my-12 p-7 rounded-3xl surface-card text-center">
      <div className="w-12 h-12 rounded-2xl bg-dangerSoft text-danger text-xl flex items-center justify-center mx-auto mb-4">
        ⚠
      </div>
      <p className="font-display text-xl font-semibold text-ink mb-2">
        Something went wrong
      </p>
      <p className="text-sm text-inkSecondary mb-6 leading-relaxed">
        {message || "Could not reach the API service."}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-5 py-2.5 rounded-full btn-primary text-sm font-medium cursor-pointer"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message = "Nothing to show yet." }) {
  return (
    <div className="text-center py-20 px-4">
      <div className="w-14 h-14 rounded-full surface-card flex items-center justify-center text-2xl text-inkMuted mx-auto mb-4">
        ◌
      </div>
      <p className="text-sm text-inkSecondary max-w-md mx-auto">{message}</p>
    </div>
  );
}
