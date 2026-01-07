import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

const TODOS_QUERY_KEY = ["todos"]
const api = import.meta.env.VITE_API

/**
 * Fetch todos from the API
 */
async function fetchTodos(search) {
  const params = new URLSearchParams()
  if (search) {
    params.append("search", search)
  }

  const response = await fetch(`${api}/api/todos?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch todos")
  }

  const data = await response.json()
  return data 
}


/**
 * Create a new todo
 */
async function createTodo(title) {
  const response = await fetch(`${api}/api/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to create todo")
  }

  return response.json()
}

/**
 * Toggle todo completed status
 */
async function toggleTodo(id) {
  const response = await fetch(`${api}/api/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to update todo")
  }

  return response.json()
}

/**
 * Hook to fetch todos with optional search
 */
export function useTodoList(search) {
  return useQuery({
    queryKey: [...TODOS_QUERY_KEY, search],
    queryFn: () => fetchTodos(search),
    staleTime: 0,
  })
}

/**
 * Hook to create a new todo
 */
export function useCreateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY })
    },
  })
}

/**
 * Hook to toggle a todo
 */
export function useToggleTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: toggleTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY })
    },
  })
}
