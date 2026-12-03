"use client";

import * as React from "react";
import {
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock3,
  GripVertical,
  MoreHorizontal,
  Plus,
  Search,
  UserRound,
} from "lucide-react";

import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHandle,
  KanbanItem,
  KanbanItemHandle,
  KanbanOverlay,
} from "@/components/ui/kanban";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SectionCards, type SectionCard } from "@/components/section-cards";

type TaskPriority = "Low" | "Medium" | "High";
type TaskType = "Design" | "Development" | "Content" | "Review";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  avatar?: string;
};

type Task = {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  type: TaskType;
  assigneeId: string;
  dueDate: string;
  progress: number;
  comments: number;
  attachments: number;
};

const teamMembers: TeamMember[] = [
  { id: "albert", name: "Albert", role: "Lead Developer" },
  { id: "sarah", name: "Sarah", role: "Designer" },
  { id: "david", name: "David", role: "Content" },
  { id: "team", name: "Team", role: "General" },
];

const initialColumns: Record<string, Task[]> = {
  todo: [
    {
      id: "task-1",
      title: "Design CMS content structure",
      description: "Prepare models for blogs, events, gallery and offers.",
      priority: "High",
      type: "Development",
      assigneeId: "albert",
      dueDate: "2026-06-02",
      progress: 35,
      comments: 3,
      attachments: 1,
    },
    {
      id: "task-2",
      title: "Build project portfolio module",
      description: "Create CRUD flow for company projects.",
      priority: "Medium",
      type: "Development",
      assigneeId: "team",
      dueDate: "2026-06-05",
      progress: 10,
      comments: 1,
      attachments: 0,
    },
  ],
  progress: [
    {
      id: "task-3",
      title: "Connect dashboard statistics API",
      description: "Display live CMS metrics on admin dashboard.",
      priority: "High",
      type: "Development",
      assigneeId: "albert",
      dueDate: "2026-05-30",
      progress: 70,
      comments: 5,
      attachments: 2,
    },
  ],
  review: [],
  done: [
    {
      id: "task-4",
      title: "Admin login page branding",
      description: "Apply AkiliNova visual direction to auth screens.",
      priority: "Low",
      type: "Design",
      assigneeId: "sarah",
      dueDate: "2026-05-24",
      progress: 100,
      comments: 2,
      attachments: 1,
    },
  ],
};

const columnTitles: Record<string, string> = {
  todo: "To Do",
  progress: "In Progress",
  review: "Review",
  done: "Done",
};

export function ProjectKanbanBoard() {
  const [columns, setColumns] = React.useState(initialColumns);
  const [open, setOpen] = React.useState(false);
  const [targetColumn, setTargetColumn] = React.useState("todo");
  const [search, setSearch] = React.useState("");
  const [form, setForm] = React.useState({
    title: "",
    description: "",
    priority: "Medium" as TaskPriority,
    type: "Development" as TaskType,
    assigneeId: "albert",
    dueDate: "",
  });

  const totalTasks = Object.values(columns).flat().length;
  const completedTasks = columns.done.length;
  const inProgressTasks = columns.progress.length;
  const reviewTasks = columns.review.length;

  function createTask() {
    if (!form.title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: form.title,
      description: form.description,
      priority: form.priority,
      type: form.type,
      assigneeId: form.assigneeId,
      dueDate: form.dueDate,
      progress: 0,
      comments: 0,
      attachments: 0,
    };

    setColumns((current) => ({
      ...current,
      [targetColumn]: [newTask, ...current[targetColumn]],
    }));

    setForm({
      title: "",
      description: "",
      priority: "Medium",
      type: "Development",
      assigneeId: "albert",
      dueDate: "",
    });

    setOpen(false);
  }

  const filteredColumns = React.useMemo(() => {
    if (!search.trim()) return columns;

    return Object.fromEntries(
      Object.entries(columns).map(([key, tasks]) => [
        key,
        tasks.filter((task) =>
          `${task.title} ${task.description}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        ),
      ]),
    );
  }, [columns, search]);

  const kanbanStatsCards: SectionCard[] = [
    {
      title: "Total Tasks",
      value: totalTasks,
      trend: {
        direction: "up",
        value: "+4",
        label: "New tasks this week",
      },
      footer: {
        primary: `${completedTasks} completed`,
        secondary: `${inProgressTasks} currently in progress`,
      },
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      trend: {
        label: "Active work increasing",
      },
      footer: {
        primary: "Execution phase",
        secondary: "Tasks currently being worked on",
      },
    },
    {
      title: "In Review",
      value: reviewTasks,
      trend: {
        direction: "down",
        value: "-1",
        label: "Review queue reducing",
      },
      footer: {
        primary: "Awaiting approval",
        secondary: "Ready for quality checks",
      },
    },
    {
      title: "Completed",
      value: completedTasks,
      trend: {
        direction: "up",
        value: "+3",
        label: "Delivery improving",
      },
      footer: {
        primary: "Finished tasks",
        secondary: "Moved to done column",
      },
    },
  ];

  return (
    <div className="space-y-5">
      <div className="">
        <SectionCards cards={kanbanStatsCards} layout="1x4" />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">Project Tasks</h2>
          <p className="text-sm text-muted-foreground">
            Create, assign, and move tasks across your workflow.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-10 pl-9 sm:w-64"
            />
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl">
                <Plus className="size-4" />
                New Task
              </Button>
            </DialogTrigger>

            <DialogContent className="rounded-2xl sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Create Task</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label>Task title</Label>
                  <Input
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="e.g. Build testimonials module"
                  />
                </div>

                <div className="grid gap-2">
                  <Label>Description</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Describe what needs to be done..."
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label>Assign to</Label>
                    <Select
                      value={form.assigneeId}
                      onValueChange={(value) =>
                        setForm((prev) => ({ ...prev, assigneeId: value }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {teamMembers.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.name} — {member.role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label>Column</Label>
                    <Select
                      value={targetColumn}
                      onValueChange={setTargetColumn}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(columnTitles).map(([key, title]) => (
                          <SelectItem key={key} value={key}>
                            {title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label>Priority</Label>
                    <Select
                      value={form.priority}
                      onValueChange={(value: TaskPriority) =>
                        setForm((prev) => ({ ...prev, priority: value }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label>Type</Label>
                    <Select
                      value={form.type}
                      onValueChange={(value: TaskType) =>
                        setForm((prev) => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Development">Development</SelectItem>
                        <SelectItem value="Content">Content</SelectItem>
                        <SelectItem value="Review">Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label>Due date</Label>
                  <Input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, dueDate: e.target.value }))
                    }
                  />
                </div>

                <Button onClick={createTask} className="h-10 rounded-xl">
                  Create Task
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Kanban
        value={columns}
        onValueChange={setColumns}
        getItemValue={(task) => task.id}
        className="overflow-x-auto"
      >
        <KanbanBoard className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {Object.entries(filteredColumns).map(([columnId, tasks]) => (
            <KanbanColumn
              key={columnId}
              value={columnId}
              className="rounded-2xl border bg-muted/25 p-3"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <KanbanColumnHandle>
                    <GripVertical className="size-4 text-muted-foreground" />
                  </KanbanColumnHandle>

                  <h3 className="text-sm font-semibold">
                    {columnTitles[columnId]}
                  </h3>

                  <Badge variant="secondary" className="rounded-full">
                    {tasks.length}
                  </Badge>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-xl"
                  onClick={() => {
                    setTargetColumn(columnId);
                    setOpen(true);
                  }}
                >
                  <Plus className="size-4" />
                </Button>
              </div>

              <KanbanColumnContent value={columnId} className="min-h-96">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          ))}
        </KanbanBoard>

        <KanbanOverlay>
          {({ value }) => {
            const task = Object.values(columns)
              .flat()
              .find((item) => item.id === value);

            return task ? <TaskCard task={task} /> : null;
          }}
        </KanbanOverlay>
      </Kanban>
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const assignee = teamMembers.find((member) => member.id === task.assigneeId);

  return (
    <KanbanItem value={task.id}>
      <Card className="rounded-2xl gap-0 border bg-background p-4 transition hover:border-primary/10">
        <div className="mb-3 flex items-start justify-between gap-3">
          <KanbanItemHandle>
            <GripVertical className="mt-0.5 size-4 text-muted-foreground" />
          </KanbanItemHandle>

          <Button
            variant="ghost"
            size="icon"
            className="-mt-2 size-7 rounded-lg"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <SoftBadge label={task.type} />
          <PriorityBadge priority={task.priority} />
        </div>

        <h4 className="text-sm font-semibold leading-5">{task.title}</h4>

        <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
          {task.description}
        </p>


        <div className="mt-4 flex items-center justify-between border-t pt-3">
          <div className="flex items-center gap-2">
            <Avatar className="size-7">
              <AvatarImage src={assignee?.avatar} />
              <AvatarFallback className="text-[10px]">
                {assignee?.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="leading-tight">
              <p className="text-xs font-medium">{assignee?.name}</p>
              <p className="text-[10px] text-muted-foreground">
                {assignee?.role}
              </p>
            </div>
          </div>

          {task.dueDate && (
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <CalendarDays className="size-3.5" />
              {new Date(task.dueDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
              })}
            </div>
          )}
        </div>
      </Card>
    </KanbanItem>
  );
}

function SoftBadge({ label }: { label: string }) {
  return (
    <Badge
      variant="secondary"
      className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
    >
      {label}
    </Badge>
  );
}

function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const styles: Record<TaskPriority, string> = {
    Low: "bg-muted text-muted-foreground",
    Medium: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
    High: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  };

  return (
    <Badge
      variant="secondary"
      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${styles[priority]}`}
    >
      {priority}
    </Badge>
  );
}
