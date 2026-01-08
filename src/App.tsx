import { Dashboard } from './components/dashboard/Dashboard'

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="font-bold text-xl text-brand-600 flex items-center gap-2">
            👟 InsoleHealth
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="text-brand-600">ダッシュボード</a>
            <a href="#" className="hover:text-slate-800">履歴</a>
            <a href="#" className="hover:text-slate-800">設定</a>
          </div>
        </div>
      </nav>
      <main>
        <Dashboard />
      </main>
    </div>
  )
}

export default App
