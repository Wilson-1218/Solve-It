export default function TopicsLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10" aria-busy="true">
      <div className="h-10 w-56 animate-pulse rounded-lg bg-muted" />
      <div className="mt-4 h-20 max-w-3xl animate-pulse rounded-lg bg-muted" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="h-20 animate-pulse rounded-xl bg-muted/80" />
        ))}
      </div>
    </div>
  );
}
