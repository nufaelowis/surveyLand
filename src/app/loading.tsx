export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full">
      <div
        role="status"
        aria-label="Loading"
        className="w-10 h-10 rounded-full border-4 animate-spin"
        style={{
          borderColor: "var(--color-primary-200)",
          borderTopColor: "var(--color-primary)",
        }}
      />
    </div>
  );
}
