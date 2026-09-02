
export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center" style={{ background: "#faf8f5" }}>
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
          style={{ borderColor: "#c2412d", borderTopColor: "transparent" }}
        />
        <p className="text-sm font-medium" style={{ color: "#c2412d" }}>Loading...</p>
      </div>
    </main>
  );
}