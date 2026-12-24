export default function Loading() {
  return (
    <div
      className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8 animate-pulse"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col items-center space-y-3 py-8">
          <div className="h-3 w-32 rounded-full bg-outline/30" />
          <div className="h-9 w-72 max-w-full rounded-xl bg-outline/25" />
          <div className="h-4 w-96 max-w-full rounded-lg bg-outline/20" />
        </div>
        <div className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="h-5 w-48 rounded-lg bg-outline/20" />
          <div className="h-4 w-full rounded bg-outline/15" />
          <div className="h-4 w-5/6 rounded bg-outline/15" />
          <div className="h-32 w-full rounded-2xl bg-surface-container-low" />
        </div>
      </div>
    </div>
  );
}
