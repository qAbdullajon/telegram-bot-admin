import { AdminLayout } from "@/components/admin-layout"
import { SynonymsTable } from "@/components/synonyms-table"

export default function SynonymsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Synonyms Management</h1>
          <p className="text-muted-foreground">Manage synonyms to improve search accuracy and user experience</p>
        </div>

        <SynonymsTable />
      </div>
    </AdminLayout>
  )
}
