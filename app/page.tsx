'use client'

import Link from 'next/link'
import { useState } from 'react'

type Todo = {
  id: string
  text: string
  completed: boolean
}

type Settings = {
  theme: 'light' | 'dark'
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [theme, setTheme] = useState<Settings['theme']>('light')

  const [draggedId, setDraggedId] = useState<string | null>(null)

  const addTodo = () => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: `New task ${todos.length + 1}`,
      completed: false,
    }
    setTodos([...todos, newTodo])
  }

  const toggleComplete = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.preventDefault()
    setDraggedId(id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOverId((e as React.DragEvent).dataTransfer.getData('text/plain'))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const id = (e as React.DragEvent).dataTransfer.getData('text/plain')
    if (draggedId) {
      const draggedIndex = todos.findIndex(t => t.id === draggedId)
      if (draggedIndex !== -1) {
        const draggedTodo = todos[draggedIndex]
        const newTodos = [...todos]
        newTodos.splice(dragOverIndex!, 0, 0, draggedTodo)
        setTodos(newTodos)
      }
      setDraggedId(null)
      setDragOverId(null)
    }
  }

  const handleDragEnd = () => {
    setDraggedId(null)
    setDragOverId(null)
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark' : ''}`}>
      <nav className="flex justify-between items-center px-6 py-4">
        <Link href="/" className={`text-2xl font-bold transition-colors ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>
          TODO
        </Link>
        <div className="flex gap-4">
          <Link href="/settings" className={`transition-colors ${theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-300 hover:text-white'}`}>
            Settings
          </Link>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2 rounded-lg transition-all hover:scale-105"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? '🌙' : '🌞'}
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className={`text-5xl md:text-7xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              My Tasks
            </h1>
            <span className="text-slate-300">
              {todos.length} task{todos.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="bg-slate-800 dark:bg-slate-700 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Tips
              </h2>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-purple-500 rounded-full" />
                  <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                    Drag items to reorder
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-blue-500 rounded-full" />
                  <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                    Drag over to position
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-500 rounded-full" />
                  <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                    Drop to complete
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-slate-500 rounded-full" />
                  <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                    Ctrl + N to add
                  </span>
                </li>
              </ul>
            </div>

            <button
              onClick={addTodo}
              className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all ${draggedId ? 'opacity-50' : 'opacity-100'}`}
            >
              + Add Task
            </button>

            {todos.length === 0 && (
              <div className="text-center text-slate-300 py-8">
                <p className="text-lg">No tasks yet. Add one to get started!</p>
              </div>
            )}

            <ul className="space-y-3">
              {todos.map(todo => (
                <div
                  key={todo.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, todo.id)}
                  onDragOver={(e) => handleDragOver(e)}
                  onDrop={(e) => handleDrop(e)}
                  onDragEnd={handleDragEnd}
                  className={`cursor-move p-4 rounded-lg transition-all ${draggedId === todo.id ? 'opacity-50' : 'opacity-100'} ${draggedId === todo.id ? 'ring-2 ring-purple-400' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(todo.id)}
                      className="w-5 h-5 rounded border-2"
                    />
                    <span className={`flex-1 ${todo.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                      {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className={`ml-auto px-2 py-1 rounded transition-colors ${theme === 'dark' ? 'bg-red-600 hover:bg-red-700' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
