export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            <span className="text-emerald-500">⚡</span> CloudLaunch
          </h1>
          <p className="text-zinc-500 text-sm mt-1">AI Agent Hosting Platform</p>
        </div>
        {children}
      </div>
    </div>
  );
}
