import { useToggleTodo, useTodoList } from "./hooks/useTodos"
import { Checkbox } from "./ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { AlertCircle, Loader2 } from "lucide-react"

export function TodoList({ search }) {
  const { data: todos = [], isLoading, error } = useTodoList(search)
  const toggleTodoMutation = useToggleTodo()

  const handleToggle = (todo) => {
    toggleTodoMutation.mutate(todo.id)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <p className="text-muted-foreground">Loading todos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <AlertCircle className="w-8 h-8 text-destructive" />
          <p className="text-destructive">
            Failed to load todos. Please try again later.
          </p>
        </div>
      </div>
    )
  }

  if (todos.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <p className="text-muted-foreground text-lg">
            {search ? "No todos found matching your search" : "No todos yet"}
          </p>
          <p className="text-muted-foreground text-sm">
            {!search && "Add one above to get started!"}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted hover:bg-muted">
            <TableHead className="w-12">#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead className="w-24 text-center">Done</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {todos.map((todo, index) => (
            <TableRow
              key={todo.id}
              className="hover:bg-muted/50 transition-colors"
            >
              <TableCell className="font-medium text-muted-foreground">
                {index + 1}
              </TableCell>
              <TableCell className="text-left">
                <span
                  className={
                    todo.completed ? "line-through text-muted-foreground text-left" : "text-left"
                  }
                >
                  {todo.title}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => handleToggle(todo)}
                  disabled={toggleTodoMutation.isPending}
                  className="mx-auto"
                  aria-label={`Toggle ${todo.title}`}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
