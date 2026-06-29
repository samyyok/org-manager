export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F0E0" }}>
      {/* TODO: AppNavbar */}
      <main className="flex mx-auto px-4 py-8 items-center justify-center">{children}</main>
    </div>
  )
}
