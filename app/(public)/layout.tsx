export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {/* TODO: PublicNavbar */}
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
