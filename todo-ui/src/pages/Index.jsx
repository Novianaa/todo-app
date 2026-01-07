import { useState } from "react"
import { TodoForm } from "../components/TodoForm"
import { TodoList } from "../components/TodoList"
import { Input } from "../components/ui/input"
import { Search } from "lucide-react"

export default function Index() {
  const [search, setSearch] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 lg:px-8 pb-6 pt-0 ">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              My Todos
            </h1>
            <p className="text-gray-600">
              Stay organized and track what matters
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="space-y-8">
          {/* Add Todo Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Add New Todo
            </h2>
            <TodoForm />
          </div>

          {/* Search Section */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search todos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>

            {/* Todos List */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Todo List
                {search && (
                  <span className="text-sm font-normal text-gray-600 ml-2">
                    (searching: "{search}")
                  </span>
                )}
              </h2>
              <TodoList search={search || undefined} />
            </div>
          </div>
        </div>
      </main>

     
    </div>
  )
}
