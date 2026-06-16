export default function OrgLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* TODO: OrgSidebar */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
