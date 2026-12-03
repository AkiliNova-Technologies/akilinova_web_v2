import { ProjectKanbanBoard } from "@/components/kanban/KanbanBoard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function KanbanPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Kanban Board</CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage internal tasks, modules, and project progress.
          </p>
        </CardHeader>

        <CardContent>
          <ProjectKanbanBoard />
        </CardContent>
      </Card>
    </div>
  )
}