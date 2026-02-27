'use client'

import { useState } from 'react'
import Link from 'next/link'

type Settings = {
  theme: 'light' | 'dark'
}

export default function Settings() {
  const [theme, setTheme] = useState<Settings['theme']>('light')

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-2xl font-bold hover:text-purple-400 transition-colors">
          TODO
        </Link>
        <div className="flex gap-6">
          <Link href="/settings" className="text-slate-300 hover:text-white font-semibold">
            Settings
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-12 text-center">
          Settings
        </h1>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-slate-800 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6">Appearance</h2>
            <p className="text-slate-300 mb-6">Customize the app appearance</p>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🌞</span>
                  <span>Light Mode</span>
                </div>
                <button
                  onClick={() => setTheme('dark')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${theme === 'dark' ? 'bg-slate-600' : 'bg-slate-200'}`}
                >
                  Toggle Dark Mode
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-xl">🌞</span>
                <span>Clear All Tasks</span>
              </div>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete all tasks?')) {
                    setTheme(theme)
                    if (typeof window !== 'undefined') {
                      localStorage.clear()
                    }
                  }
                }}
                  className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-all"
                >
                  Clear All Tasks
                </button>
              </div>
            </div>

            <div className="bg-slate-700 rounded-xl p-8">
              <h2 className="text-3xl font-bold mb-6">Data Management</h2>
              <p className="text-slate-300 mb-6">Export or clear your task data</p>
              <div className="space-y-4">
                <button
                  onClick={() => {
                    const tasks = JSON.parse(localStorage.getItem('todos') || '[]')
                    const blob = new Blob([JSON.stringify(tasks, null, 2)])
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = 'todos.json'
                    document.body.appendChild(a)
                    a.click()
                  }}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                >
                  Export Tasks (JSON)
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear all tasks?')) {
                      setTheme(theme)
                      if (typeof window !== 'undefined') {
                        localStorage.clear()
                      }
                    }
                    }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                >
                  Clear All Tasks
                </button>
              </div>
            </div>
          </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Built With Skills</h2>
            <div className="flex justify-center gap-6 flex-wrap">
              <div className="bg-slate-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-2">Design</h3>
                <p className="text-slate-300">Frontend design with Tailwind CSS + shadcn/ui</p>
                <div className="text-purple-400 font-bold">frontend-design-ultimate</div>
              </div>

              <div className="bg-slate-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-2">AI Tools</h3>
                <p className="text-slate-300">Multi-tool AI development workflows</p>
                <div className="flex gap-2 flex-wrap">
                  <div className="text-green-400 font-bold">find-skills</div>
                  <div className="text-blue-400 font-bold">agent-browser</div>
                  <div className="text-purple-400 font-bold">skill-creator</div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-2">Deployment</h3>
                <p className="text-slate-300">Vercel integration and deployment</p>
                <div className="flex gap-2">
                  <div className="text-purple-400 font-bold">vercel-react-native-skills</div>
                  <div className="text-purple-400 font-bold">vercel-react-best-practices</div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-2">Auditing</h3>
                <p className="text-slate-300">Website and SEO optimization tools</p>
                <div className="flex gap-2">
                  <div className="text-red-400 font-bold">audit-website</div>
                  <div className="text-orange-400 font-bold">seo-audit</div>
                </div>
              </div>
            </div>
          </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="text-slate-300">
            Professional drag-and-drop interface with dark mode support and persistent storage.
          </p>
        </div>
      </main>
    </div>
  )
}
