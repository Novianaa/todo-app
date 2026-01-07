import { useState } from "react"
import { useCreateTodo } from "./hooks/useTodos"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Plus, AlertCircle } from "lucide-react"

export function TodoForm() {
  const [title, setTitle] = useState("")
  const [error, setError] = useState(null)
  const createTodoMutation = useCreateTodo()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
console.log({title})
    if (!title.trim()) {
      setError("Please enter a todo title")
      return
    }

    try {
      await createTodoMutation.mutateAsync(title)
      setTitle("")
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to add todo"
      setError(errorMessage)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Add a new todo..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            setError(null)
          }}
          disabled={createTodoMutation.isPending}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={createTodoMutation.isPending}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add
        </Button>
      </div>
      {error && (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
      {createTodoMutation.isError && (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>
            {createTodoMutation.error instanceof Error
              ? createTodoMutation.error.message
              : "Failed to add todo"}
          </span>
        </div>
      )}
    </form>
  )
}
